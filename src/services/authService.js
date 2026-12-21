import { db, auth } from './firebase.js';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { createStudentAccount, studentAuthEmail } from './teacherService.js';
import { 
    doc, 
    getDoc, 
    getDocs, 
    setDoc, 
    updateDoc, 
    collection,
    where,
    query, 
    orderBy, 
    limit, 
    arrayUnion, 
    increment 
} from 'firebase/firestore';

const PROFILE_KEY = 'cyber_academy_profile';
const ACCOUNTS_KEY = 'caq_local_accounts';
const TEACHER_TEST_MODE_KEY = 'caq_teacher_test_mode';
const TEACHER_TEST_BACKUP_KEY = 'caq_teacher_test_backup';

// Helper for safe timeout on network queries
export const withTimeout = (promise, ms = 1500) => {
    return Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('TIMEOUT')), ms))
    ]);
};

export const getLocalProfile = () => {
    try {
        const data = localStorage.getItem(PROFILE_KEY);
        const profile = data ? JSON.parse(data) : null;
        if (profile) {
            profile.badges = profile.badges || [];
            profile.completedGames = profile.completedGames || [];
            profile.gameScores = profile.gameScores || {};
            profile.bestGameScores = profile.bestGameScores || {};
            profile.playCounts = profile.playCounts || {};
            profile.customBadges = profile.customBadges || [];
            profile.leaderboardVisible = profile.leaderboardVisible === true;
            profile.xp = profile.xp || 0;
            profile.level = profile.level || 1;
            profile.metaData = profile.metaData || { color: 'blue', type: 'standard' };
            profile.onboardingCompleted = profile.onboardingCompleted || false;
        }
        return profile;
    } catch (e) {
        console.error('Error reading local profile:', e);
        return null;
    }
};

export const hasActiveMemberSession = () => {
    const profile = getLocalProfile();
    if (!profile || typeof profile.codename !== 'string' || !profile.codename.trim()) {
        return false;
    }
    if (profile.isTeacherTestProfile) {
        try {
            const teacher = JSON.parse(localStorage.getItem('cyber_academy_teacher') || 'null');
            return Boolean(teacher?.uid);
        } catch {
            return false;
        }
    }
    return Boolean(profile.authUid || profile.id);
};

export const getAllLocalAccounts = () => {
    try {
        const data = localStorage.getItem(ACCOUNTS_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        return [];
    }
};

export const saveLocalProfile = (profile) => {
    if (!profile) return;
    try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        
        // Save to persistent accounts list for multi-account switching
        const accounts = getAllLocalAccounts();
        const existingIdx = accounts.findIndex(a => a.codename?.toLowerCase() === profile.codename?.toLowerCase());
        if (existingIdx !== -1) {
            accounts[existingIdx] = profile;
        } else {
            accounts.push(profile);
        }
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (e) {
        console.error('Error saving local profile:', e);
    }
};

export const logout = () => {
    try {
        localStorage.removeItem(PROFILE_KEY);
        localStorage.removeItem('caq_user_profile');
        localStorage.removeItem('caq_session');
    } catch (e) {
        console.error('Logout error:', e);
    }
};

export const enterTeacherTestMode = () => {
    const teacherData = (() => {
        try { return JSON.parse(localStorage.getItem('cyber_academy_teacher') || 'null'); }
        catch (error) { return null; }
    })();
    const currentProfile = getLocalProfile();
    if (!localStorage.getItem(TEACHER_TEST_BACKUP_KEY) && currentProfile && !currentProfile.isTeacherTestProfile) {
        localStorage.setItem(TEACHER_TEST_BACKUP_KEY, JSON.stringify(currentProfile));
    }

    const teacherName = teacherData?.email?.split('@')[0] || 'ogretmen';
    const testProfile = {
        id: `teacher-test-${teacherData?.uid || teacherName}`,
        authUid: teacherData?.uid || '',
        role: 'teacher-test',
        isTeacherTestProfile: true,
        codename: `Öğretmen-${teacherName}`.slice(0, 20),
        avatar_type: 'fish',
        metaData: { color: 'blue', type: 'standard' },
        xp: 0,
        level: 1,
        badges: [],
        completedGames: [],
        gameScores: {},
        bestGameScores: {},
        playCounts: {},
        customBadges: [],
        leaderboardVisible: false,
        onboardingCompleted: true,
        created_at: new Date().toISOString()
    };
    saveLocalProfile(testProfile);
    localStorage.setItem(TEACHER_TEST_MODE_KEY, 'true');
    return testProfile;
};

export const exitTeacherTestMode = () => {
    if (localStorage.getItem(TEACHER_TEST_MODE_KEY) !== 'true') return;
    const backup = localStorage.getItem(TEACHER_TEST_BACKUP_KEY);
    try {
        const accounts = getAllLocalAccounts().filter(account => !account.isTeacherTestProfile);
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (error) {}
    localStorage.removeItem(TEACHER_TEST_MODE_KEY);
    localStorage.removeItem(TEACHER_TEST_BACKUP_KEY);
    if (backup) {
        try { saveLocalProfile(JSON.parse(backup)); return; } catch (error) {}
    }
    logout();
};

/**
 * Creates a new student profile in Firebase Firestore and LocalStorage
 */
export const createProfile = async (codename, avatarType = 'fish', metaData = {}, password = '') => {
    const cleanName = codename.trim();
    const docId = cleanName.toLowerCase();
    if (!password || password.length < 6) throw new Error('STUDENT_PASSWORD_REQUIRED');
    const authUser = await createStudentAccount(cleanName, password);
    await signInWithEmailAndPassword(auth, studentAuthEmail(cleanName), password);

    const newProfile = {
        id: docId,
        authUid: authUser.uid,
        role: 'student',
        codename: cleanName,
        avatar_type: avatarType,
        metaData: {
            color: metaData.color || 'blue',
            type: metaData.type || 'standard'
        },
        xp: 0,
        level: 1,
        badges: [],
        completedGames: [],
        gameScores: {},
        bestGameScores: {},
        playCounts: {},
        customBadges: [],
        leaderboardVisible: false,
        onboardingCompleted: false,
        created_at: new Date().toISOString()
    };

    // 1. Save locally first for instant UI response (0ms)
    saveLocalProfile(newProfile);

    // 2. Save to Firestore (persists offline via IndexedDB & syncs to cloud)
    try {
        setDoc(doc(db, 'profiles', docId), newProfile).catch(err => {
            console.warn('[Firestore] Background write error (persisted locally):', err?.message);
        });
    } catch (e) {
        console.warn('[Firestore] Write initiated offline:', e?.message);
    }

    return newProfile;
};

export const checkCodenameUnique = async (codename) => {
    const cleanName = codename.trim();
    const docId = cleanName.toLowerCase();
    
    // Check locally saved accounts
    const localAccounts = getAllLocalAccounts();
    const existsLocally = localAccounts.some(a => a.codename?.toLowerCase() === docId);
    if (existsLocally) {
        return false;
    }

    // Check Firebase Firestore
    try {
        const snap = await withTimeout(getDoc(doc(db, 'profiles', docId)), 1500);
        return !snap.exists();
    } catch (e) {
        console.log('[Firestore] Codename check offline or timed out, allowing name.');
        return true;
    }
};

export const awardBadge = async (badgeId) => {
    const profile = getLocalProfile();
    if (!profile) return;

    if (!profile.badges.includes(badgeId)) {
        profile.badges.push(badgeId);
        profile.xp += 100;
        saveLocalProfile(profile);
        console.log(`[Rozet] Başarıyla kaydedildi: ${badgeId}`);

        // Update Firestore
        try {
            const docId = profile.codename.toLowerCase();
            updateDoc(doc(db, 'profiles', docId), {
                badges: arrayUnion(badgeId),
                xp: increment(100)
            }).catch(err => console.warn('[Firestore] Rozet senkronizasyonu:', err?.message));
        } catch (err) {}
    }
};

export const completeGame = async (gameId, score) => {
    const profile = getLocalProfile();
    if (!profile) return;

    const earnedScore = Math.max(0, Number(score) || 0);
    profile.xp = (profile.xp || 0) + earnedScore;
    profile.gameScores = profile.gameScores || {};
    profile.bestGameScores = profile.bestGameScores || {};
    profile.playCounts = profile.playCounts || {};

    profile.gameScores[gameId] = (profile.gameScores[gameId] || 0) + earnedScore;
    profile.bestGameScores[gameId] = Math.max(profile.bestGameScores[gameId] || 0, earnedScore);
    profile.playCounts[gameId] = (profile.playCounts[gameId] || 0) + 1;

    if (!profile.completedGames.includes(gameId)) {
        profile.completedGames.push(gameId);
    }
    saveLocalProfile(profile);
    console.log(`[Oyun Tamamlandı] ${gameId} | Kazanılan: ${earnedScore} | Toplam Oyun Puanı: ${profile.gameScores[gameId]} | Yeni XP: ${profile.xp}`);

    // Update Firestore
    try {
        const docId = profile.codename.toLowerCase();
        updateDoc(doc(db, 'profiles', docId), {
            completedGames: arrayUnion(gameId),
            xp: increment(earnedScore),
            [`gameScores.${gameId}`]: increment(earnedScore),
            [`bestGameScores.${gameId}`]: profile.bestGameScores[gameId],
            [`playCounts.${gameId}`]: profile.playCounts[gameId]
        }).catch(err => console.warn('[Firestore] İlerleme senkronizasyonu:', err?.message));
    } catch (err) {}
};

export const addCustomBadge = async ({ gameScene, name, icon, skill }) => {
    const profile = getLocalProfile();
    if (!profile) return null;

    const badge = {
        id: `custom_${Date.now()}`,
        gameScene,
        name: name.trim(),
        icon: (icon || '🏅').trim(),
        skill: skill.trim(),
        createdAt: new Date().toISOString()
    };

    profile.customBadges = profile.customBadges || [];
    profile.customBadges.push(badge);
    saveLocalProfile(profile);

    try {
        const docId = profile.codename.toLowerCase();
        updateDoc(doc(db, 'profiles', docId), {
            customBadges: arrayUnion(badge)
        }).catch(err => console.warn('[Firestore] Özel rozet kaydı:', err?.message));
    } catch (err) {}

    return badge;
};

export const removeCustomBadge = async (badgeId) => {
    const profile = getLocalProfile();
    if (!profile) return;

    profile.customBadges = (profile.customBadges || []).filter(b => b.id !== badgeId);
    saveLocalProfile(profile);

    try {
        const docId = profile.codename.toLowerCase();
        updateDoc(doc(db, 'profiles', docId), {
            customBadges: profile.customBadges
        }).catch(err => console.warn('[Firestore] Özel rozet silme:', err?.message));
    } catch (err) {}
};

export const loginWithCodename = async (codename) => {
    const cleanName = codename.trim();
    const docId = cleanName.toLowerCase();

    // 1. Fast check in local storage accounts
    const localAccounts = getAllLocalAccounts();
    const localMatch = localAccounts.find(a => a.codename?.toLowerCase() === docId);
    if (localMatch) {
        saveLocalProfile(localMatch);
        console.log('[Auth] Yerel hesap yüklendi:', localMatch.codename);
        return localMatch;
    }

    // 2. Query Firebase Firestore
    try {
        const snap = await withTimeout(getDoc(doc(db, 'profiles', docId)), 2000);
        if (snap.exists()) {
            const data = snap.data();
            saveLocalProfile(data);
            console.log('[Firestore] Uzak profil başarıyla yüklendi:', data.codename);
            return data;
        }
    } catch (err) {
        console.warn('[Firestore] Giriş hatası veya zaman aşımı:', err?.message);
    }

    return null;
};

export const loginWithCodenameAndPassword = async (codename, password) => {
    const cleanName = codename.trim();
    const credential = await signInWithEmailAndPassword(auth, studentAuthEmail(cleanName), password);
    const snap = await withTimeout(getDoc(doc(db, 'profiles', cleanName.toLowerCase())), 2500);
    if (!snap.exists()) throw new Error('PROFILE_NOT_FOUND');
    const profile = { ...snap.data(), authUid: credential.user.uid };
    saveLocalProfile(profile);
    return profile;
};

// Default Academy Champions for leaderboard
const DEFAULT_ACADEMY_LEADERS = [
    { codename: 'DenizMuhafızı', xp: 1450, level: 5 },
    { codename: 'SiberKalkan', xp: 1200, level: 4 },
    { codename: 'OkyanusCasusu', xp: 950, level: 3 },
    { codename: 'DerinAğ', xp: 800, level: 3 },
    { codename: 'SiberMercan', xp: 650, level: 2 },
    { codename: 'BalıkDedektif', xp: 500, level: 2 },
    { codename: 'KriptoYunus', xp: 350, level: 1 }
];

export const getLeaderboard = async () => {
    // 1. Query Firestore for top 10 profiles by XP
    try {
        const q = query(
            collection(db, 'profiles'),
            where('leaderboardVisible', '==', true),
            orderBy('xp', 'desc'),
            limit(10)
        );
        const snap = await withTimeout(getDocs(q), 1800);
        if (!snap.empty) {
            const remoteLeaders = snap.docs.map(d => d.data());
            if (remoteLeaders.length >= 5) {
                return remoteLeaders;
            }
            // If few remote profiles, merge with default champions
            const merged = new Map();
            DEFAULT_ACADEMY_LEADERS.forEach(l => merged.set(l.codename.toLowerCase(), l));
            remoteLeaders.forEach(r => merged.set(r.codename.toLowerCase(), r));
            return Array.from(merged.values()).sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 10);
        }
    } catch (e) {
        console.log('[Leaderboard] Firestore okuma zaman aşımı, yerel lider tablosuna dönüldü.');
    }

    // 2. Fallback: Build local & simulated leaderboard instantly
    const localAccounts = getAllLocalAccounts();
    const current = getLocalProfile();

    const mergedMap = new Map();
    DEFAULT_ACADEMY_LEADERS.forEach(l => mergedMap.set(l.codename.toLowerCase(), { ...l }));
    localAccounts.forEach(a => {
        if (a && a.codename) {
            mergedMap.set(a.codename.toLowerCase(), { codename: a.codename, xp: a.xp || 0, level: a.level || 1 });
        }
    });
    if (current && current.codename) {
        mergedMap.set(current.codename.toLowerCase(), { codename: current.codename, xp: current.xp || 0, level: current.level || 1 });
    }

    return Array.from(mergedMap.values()).sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 10);
};

export const updateMetaData = (metaData) => {
    const profile = getLocalProfile();
    if (!profile) return;
    profile.metaData = { ...profile.metaData, ...metaData };
    saveLocalProfile(profile);
    localStorage.setItem('caq_fish_pref', JSON.stringify(profile.metaData));

    try {
        const docId = profile.codename.toLowerCase();
        updateDoc(doc(db, 'profiles', docId), {
            metaData: profile.metaData
        }).catch(console.warn);
    } catch (e) {}
};

export const updateLeaderboardPreference = (visible) => {
    const profile = getLocalProfile();
    if (!profile) return;

    profile.leaderboardVisible = visible === true;
    saveLocalProfile(profile);

    try {
        const docId = profile.codename.toLowerCase();
        updateDoc(doc(db, 'profiles', docId), {
            leaderboardVisible: profile.leaderboardVisible
        }).catch(console.warn);
    } catch (e) {
        console.warn('[Firestore] Liderlik görünürlüğü kaydedilemedi:', e?.message);
    }
};

/**
 * Onboarding durumunu tamamlandı olarak işaretler (LocalStorage + Firestore).
 */
export const markOnboardingCompleted = (codename) => {
    const profile = getLocalProfile();
    if (profile) {
        profile.onboardingCompleted = true;
        saveLocalProfile(profile);
    }
    const name = codename || profile?.codename;
    if (name) {
        localStorage.setItem(`caq_onboarding_${name.toLowerCase()}`, 'true');
        sessionStorage.setItem(`caq_onboarding_dismissed_${name.toLowerCase()}`, 'true');
    }
    try {
        if (profile?.codename) {
            const docId = profile.codename.toLowerCase();
            updateDoc(doc(db, 'profiles', docId), {
                onboardingCompleted: true
            }).catch(console.warn);
        }
    } catch (e) {}
};

/**
 * Onboarding sürecinin tetiklenip tetiklenmeyeceğini denetler.
 * Şart: SADECE ilk kez giriş yapıyorsa VEYA completed_games == 0 ise.
 * ya da forceManual=true olduğunda (ör. balığa tıklandığında).
 */
export const shouldShowOnboarding = (forceManual = false) => {
    if (forceManual) return true;
    const profile = getLocalProfile();
    if (!profile || !profile.codename) return false;

    const lowerName = profile.codename.toLowerCase();
    
    // Oturum içinde zaten izlendiyse/kapatıldıysa her sahne değişiminde tekrar zorlama
    const sessionDismissed = sessionStorage.getItem(`caq_onboarding_dismissed_${lowerName}`) === 'true';
    if (sessionDismissed) return false;

    const completedCount = (profile.completedGames && Array.isArray(profile.completedGames)) ? profile.completedGames.length : 0;
    const localFlag = localStorage.getItem(`caq_onboarding_${lowerName}`);
    const isCompleted = profile.onboardingCompleted === true || localFlag === 'true';

    // Şart: SADECE kullanıcı "ilk kez giriş yapıyorsa" (!isCompleted) 
    // VEYA "daha önce hiç oyun tamamlamadıysa" (completedCount == 0)
    if (!isCompleted || completedCount === 0) {
        return true;
    }

    return false;
};

