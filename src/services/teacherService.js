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
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';

const TEACHER_KEY = 'cyber_academy_teacher';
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
    await setDoc(doc(db, 'teachers', credential.user.uid), {
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: displayName.trim() || 'Öğretmen',
        role: 'teacher',
        emailVerified: false,
        createdAt: serverTimestamp()
    });
    return credential.user;
};

export const teacherLogin = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (!credential.user.emailVerified) {
        await sendEmailVerification(credential.user).catch(() => {});
        await signOut(auth);
        throw new Error('EMAIL_NOT_VERIFIED');
    }

    const teacherSnap = await getDoc(doc(db, 'teachers', credential.user.uid));
    if (!teacherSnap.exists() || teacherSnap.data().role !== 'teacher') {
        await signOut(auth);
        throw new Error('TEACHER_ROLE_REQUIRED');
    }

    const teacher = { uid: credential.user.uid, ...teacherSnap.data(), emailVerified: true };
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
    callTeacherFunction('createStudent', { codename: codename.trim(), password });

export const addExistingStudentForTeacher = (codename) =>
    callTeacherFunction('addExistingStudent', { codename: codename.trim() });

export const resetStudentPassword = (codename, password) =>
    callTeacherFunction('resetStudentPassword', { codename: codename.trim(), password });

export const getTeacherStudents = () => callTeacherFunction('getTeacherStudents', {});

export const migrateStudentPasswords = () => callTeacherFunction('migrateLegacyStudents', {});

export const createStudentAccount = async (codename, password) => {
    const email = studentAuthEmail(codename);
    const credential = await createUserWithEmailAndPassword(studentRegistrationAuth, email, password);
    await signOut(studentRegistrationAuth);
    await signInWithEmailAndPassword(auth, email, password);
    return credential.user;
};

export const studentAuthEmail = (codename) => {
    const normalized = codename.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    return `${normalized}@students.${firebaseConfig.projectId}.local`;
};

