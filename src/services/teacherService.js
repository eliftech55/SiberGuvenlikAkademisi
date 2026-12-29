import { auth, db } from './firebase.js';
import { firebaseConfig } from './firebase.js';
import { initializeApp, getApps } from 'firebase/app';
import {
    createUserWithEmailAndPassword,
    getAuth,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut
} from 'firebase/auth';
import { doc, getDoc, getDocs, setDoc, updateDoc, collection, query, where, serverTimestamp } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';

const TEACHER_KEY = 'cyber_academy_teacher';
export const ADMIN_EMAIL = 'elifgencosmanoglu@gmail.com';
export const TEACHER_EMAIL = 'elifgencosmanoglu@hotmail.com';
const functions = getFunctions();
const studentRegistrationApp = getApps().find(app => app.name === 'student-registration')
    || initializeApp(firebaseConfig, 'student-registration');
const studentRegistrationAuth = getAuth(studentRegistrationApp);

export const getLocalTeacher = () => {
    try {
        const raw = localStorage.getItem(TEACHER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (error) {
        return null;
    }
};

const saveLocalTeacher = (teacher) => {
    if (teacher) localStorage.setItem(TEACHER_KEY, JSON.stringify(teacher));
    else localStorage.removeItem(TEACHER_KEY);
};

export const teacherRegister = async (email, password, displayName = '') => {
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await sendEmailVerification(credential.user);
    const normalizedEmail = email.trim().toLowerCase();
    const role = normalizedEmail === ADMIN_EMAIL ? 'admin' : 'teacher';
    await setDoc(doc(db, 'teachers', credential.user.uid), {
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: displayName.trim() || 'Öğretmen',
        role,
        emailVerified: false,
        createdAt: serverTimestamp()
    });
    return credential.user;
};

export const teacherLogin = async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
    if (!credential.user.emailVerified) {
        await sendEmailVerification(credential.user).catch(() => {});
        await signOut(auth);
        throw new Error('EMAIL_NOT_VERIFIED');
    }

    const teacherRef = doc(db, 'teachers', credential.user.uid);
    const teacherSnap = await getDoc(teacherRef);
    const expectedRole = normalizedEmail === ADMIN_EMAIL ? 'admin' : normalizedEmail === TEACHER_EMAIL ? 'teacher' : null;
    const existingRole = teacherSnap.exists() ? teacherSnap.data().role : null;
    if (!expectedRole && (!teacherSnap.exists() || !['teacher', 'admin'].includes(existingRole))) {
        await signOut(auth);
        throw new Error('TEACHER_ROLE_REQUIRED');
    }

    const role = expectedRole || existingRole;
    if (!teacherSnap.exists() || existingRole !== role) {
        await setDoc(teacherRef, {
            uid: credential.user.uid,
            email: normalizedEmail,
            displayName: teacherSnap.data()?.displayName || 'Öğretmen',
            role,
            emailVerified: true,
            createdAt: teacherSnap.data()?.createdAt || serverTimestamp()
        }, { merge: true });
    }

    const teacher = { uid: credential.user.uid, ...(teacherSnap.exists() ? teacherSnap.data() : {}), email: normalizedEmail, role, emailVerified: true };
    saveLocalTeacher(teacher);
    return teacher;
};

export const teacherLogout = async () => {
    await signOut(auth).catch(() => {});
    saveLocalTeacher(null);
};

export const requestTeacherPasswordReset = (email) => sendPasswordResetEmail(auth, email.trim());

const callTeacherFunction = async (name, data) => {
    const teacher = getLocalTeacher();
    if (!teacher?.uid) throw new Error('TEACHER_LOGIN_REQUIRED');
    return httpsCallable(functions, name)(data);
};

export const createStudentForTeacher = (codename, password) =>
    createStudentAccountForTeacher(codename.trim(), password);

export const addExistingStudentForTeacher = (codename) =>
    addExistingStudentClient(codename.trim());

export const resetStudentPassword = (codename, password) =>
    callTeacherFunction('resetStudentPassword', { codename: codename.trim(), password });

export const deleteStudentForTeacher = (codename) =>
    callTeacherFunction('deleteStudent', { codename: codename.trim() });

export const getTeacherStudents = async () => {
    const teacher = getLocalTeacher();
    if (!teacher?.uid) throw new Error('TEACHER_LOGIN_REQUIRED');
    const snap = teacher.role === 'admin'
        ? await getDocs(collection(db, 'profiles'))
        : await getDocs(query(collection(db, 'profiles'), where('teacherIds', 'array-contains', teacher.uid)));
    return { data: { students: snap.docs.map(student => ({ id: student.id, ...student.data() })) } };
};

export const getAdminTeachers = async () => {
    const teacher = getLocalTeacher();
    if (teacher?.role !== 'admin') throw new Error('ADMIN_REQUIRED');
    const snap = await getDocs(collection(db, 'teachers'));
    return { data: { teachers: snap.docs.map(item => ({ id: item.id, ...item.data() })) } };
};

export const migrateStudentPasswords = async () => {
    const teacher = getLocalTeacher();
    if (!teacher?.uid) throw new Error('TEACHER_LOGIN_REQUIRED');
    const snap = await getDocs(collection(db, 'profiles'));
    let updated = 0;
    let skipped = 0;

    for (const profileDoc of snap.docs) {
        const profile = profileDoc.data();
        if (profile.role === 'teacher' || !profile.codename) continue;
        if (profile.authUid) {
            skipped += 1;
            continue;
        }

        const student = await createStudentAccount(profile.codename, '123456');
        await updateDoc(profileDoc.ref, {
            authUid: student.uid,
            role: 'student',
            teacherIds: [teacher.uid]
        });
        updated += 1;
    }
    return { data: { updated, skipped } };
};

const createStudentAccountForTeacher = async (codename, password) => {
    const teacher = getLocalTeacher();
    if (!teacher?.uid) throw new Error('TEACHER_LOGIN_REQUIRED');
    const id = codename.toLowerCase();
    const existing = await getDoc(doc(db, 'profiles', id));
    if (existing.exists()) throw new Error('Bu kod adı zaten kayıtlı.');
    const student = await createStudentAccount(codename, password);
    await setDoc(doc(db, 'profiles', id), {
        id,
        authUid: student.uid,
        role: 'student',
        codename,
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
        teacherIds: [teacher.uid],
        onboardingCompleted: false,
        created_at: new Date().toISOString()
    });
    return { data: { codename } };
};

const addExistingStudentClient = async (codename) => {
    const teacher = getLocalTeacher();
    if (!teacher?.uid) throw new Error('TEACHER_LOGIN_REQUIRED');
    const ref = doc(db, 'profiles', codename.toLowerCase());
    const snap = await getDoc(ref);
    if (!snap.exists()) throw new Error('Öğrenci bulunamadı.');
    const data = snap.data();
    await updateDoc(ref, { teacherIds: [...new Set([...(data.teacherIds || []), teacher.uid])] });
    return { data: { codename: data.codename } };
};

export const createStudentAccount = async (codename, password) => {
    const email = studentAuthEmail(codename);
    const credential = await createUserWithEmailAndPassword(studentRegistrationAuth, email, password);
    await signOut(studentRegistrationAuth);
    return credential.user;
};

export const studentAuthEmail = (codename) => {
    const normalized = codename.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    return `${normalized}@students.${firebaseConfig.projectId}.local`;
};

