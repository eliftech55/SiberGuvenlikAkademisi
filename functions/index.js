const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

initializeApp();
const auth = getAuth();
const db = getFirestore();

const studentEmail = (codename) => `${codename.toLowerCase().replace(/[^a-z0-9._-]/g, '')}@students.cyberacademyquest.local`;

const requireTeacher = async (request) => {
    const uid = request.auth?.uid;
    if (!uid) throw new HttpsError('unauthenticated', 'Öğretmen girişi gerekli.');
    const teacher = await db.doc(`teachers/${uid}`).get();
    if (!teacher.exists || !['teacher', 'admin'].includes(teacher.data().role)) {
        throw new HttpsError('permission-denied', 'Bu işlem yalnızca öğretmenler içindir.');
    }
    return uid;
};

const validateStudent = (codename, password) => {
    if (!/^[a-zA-Z0-9._-]{3,20}$/.test(codename || '')) {
        throw new HttpsError('invalid-argument', 'Kod adı 3-20 karakter olmalı; yalnızca harf, sayı, nokta, alt çizgi veya tire içermeli.');
    }
    if (password !== undefined && (!password || password.length < 6)) {
        throw new HttpsError('invalid-argument', 'Parola en az 6 karakter olmalı.');
    }
};

exports.createStudent = onCall(async (request) => {
    const teacherUid = await requireTeacher(request);
    const { codename, password } = request.data || {};
    validateStudent(codename, password);
    const id = codename.toLowerCase();
    const profileRef = db.doc(`profiles/${id}`);
    if ((await profileRef.get()).exists) throw new HttpsError('already-exists', 'Bu kod adı zaten kayıtlı.');

    let user;
    try {
        user = await auth.createUser({
            email: studentEmail(codename),
            password,
            displayName: codename
        });
        await auth.setCustomUserClaims(user.uid, { role: 'student' });
        await profileRef.set({
            id,
            authUid: user.uid,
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
            teacherIds: [teacherUid],
            onboardingCompleted: false,
            created_at: new Date().toISOString()
        });
        return { uid: user.uid, codename };
    } catch (error) {
        if (user?.uid) await auth.deleteUser(user.uid).catch(() => {});
        if (error.code === 'auth/email-already-exists') throw new HttpsError('already-exists', 'Bu kod adı zaten kayıtlı.');
        throw new HttpsError('internal', 'Öğrenci oluşturulamadı.');
    }
});

exports.addExistingStudent = onCall(async (request) => {
    const teacherUid = await requireTeacher(request);
    const codename = String(request.data?.codename || '').trim();
    validateStudent(codename);
    const ref = db.doc(`profiles/${codename.toLowerCase()}`);
    const snap = await ref.get();
    if (!snap.exists || snap.data().role !== 'student') throw new HttpsError('not-found', 'Öğrenci bulunamadı.');
    await ref.update({ teacherIds: FieldValue.arrayUnion(teacherUid) });
    return { codename: snap.data().codename };
});

exports.getTeacherStudents = onCall(async (request) => {
    const teacherUid = await requireTeacher(request);
    const snap = await db.collection('profiles').where('teacherIds', 'array-contains', teacherUid).get();
    return { students: snap.docs.map(doc => ({ id: doc.id, ...doc.data() })) };
});

exports.resetStudentPassword = onCall(async (request) => {
    const teacherUid = await requireTeacher(request);
    const { codename, password } = request.data || {};
    validateStudent(codename, password);
    const ref = db.doc(`profiles/${String(codename).toLowerCase()}`);
    const snap = await ref.get();
    if (!snap.exists || !snap.data().teacherIds?.includes(teacherUid)) {
        throw new HttpsError('permission-denied', 'Bu öğrenci sınıfınıza bağlı değil.');
    }
    await auth.updateUser(snap.data().authUid, { password });
    return { success: true };
});

exports.deleteStudent = onCall(async (request) => {
    const teacherUid = await requireTeacher(request);
    const codename = String(request.data?.codename || '').trim().toLowerCase();
    if (!codename) throw new HttpsError('invalid-argument', 'Öğrenci kod adı gerekli.');
    const ref = db.doc(`profiles/${codename}`);
    const snap = await ref.get();
    if (!snap.exists || snap.data().role !== 'student') throw new HttpsError('not-found', 'Öğrenci bulunamadı.');
    const profile = snap.data();
    const teacherIds = profile.teacherIds || [];
    if (!teacherIds.includes(teacherUid)) throw new HttpsError('permission-denied', 'Bu öğrenci sınıfınıza bağlı değil.');
    const remainingTeacherIds = teacherIds.filter(id => id !== teacherUid);
    if (remainingTeacherIds.length > 0) await ref.update({ teacherIds: remainingTeacherIds });
    else {
        await ref.delete();
        if (profile.authUid) await auth.deleteUser(profile.authUid).catch(() => {});
    }
    return { success: true, deleted: remainingTeacherIds.length === 0 };
});

exports.migrateLegacyStudents = onCall(async (request) => {
    const teacherUid = await requireTeacher(request);
    const snap = await db.collection('profiles').get();
    let updated = 0;

    for (const profileDoc of snap.docs) {
        const profile = profileDoc.data();
        if (profile.role === 'teacher' || !profile.codename) continue;
        const email = studentEmail(profile.codename);
        let uid = profile.authUid;

        try {
            if (uid) {
                await auth.updateUser(uid, { password: '123456' });
            } else {
                const user = await auth.createUser({
                    email,
                    password: '123456',
                    displayName: profile.codename
                });
                uid = user.uid;
                await auth.setCustomUserClaims(uid, { role: 'student' });
            }
            await profileDoc.ref.set({
                authUid: uid,
                role: 'student',
                teacherIds: FieldValue.arrayUnion(teacherUid)
            }, { merge: true });
            updated += 1;
        } catch (error) {
            if (error.code === 'auth/email-already-exists') {
                const user = await auth.getUserByEmail(email);
                await auth.updateUser(user.uid, { password: '123456' });
                await profileDoc.ref.set({
                    authUid: user.uid,
                    role: 'student',
                    teacherIds: FieldValue.arrayUnion(teacherUid)
                }, { merge: true });
                updated += 1;
            }
        }
    }

    return { updated };
});

