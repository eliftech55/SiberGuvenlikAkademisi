import {
    createStudentForTeacher,
    getAdminTeachers,
    getLocalTeacher,
    getTeacherStudents,
    deleteStudentForTeacher,
    requestTeacherPasswordReset,
    resetStudentPassword,
    teacherLogin,
    teacherLogout,
    teacherRegister
} from './teacherService.js';
import { ACADEMY_GAMES } from '../config/academyCatalog.js';
import { enterTeacherTestMode, exitTeacherTestMode } from './authService.js';

const panelId = 'teacher-panel-overlay';
let suspendedKeyboardPlugins = [];

const suspendGameKeyboard = () => {
    suspendedKeyboardPlugins = [];
    const scenes = window.phaserGame?.scene?.getScenes?.(true) || [];
    scenes.forEach((scene) => {
        const keyboard = scene.input?.keyboard;
        if (!keyboard) return;
        suspendedKeyboardPlugins.push({ keyboard, enabled: keyboard.enabled });
        keyboard.enabled = false;
    });
};

const restoreGameKeyboard = () => {
    suspendedKeyboardPlugins.forEach(({ keyboard, enabled }) => {
        keyboard.enabled = enabled;
    });
    suspendedKeyboardPlugins = [];
};

const showMessage = (message, type = 'info') => {
    const el = document.getElementById('teacher-panel-message');
    if (!el) return;
    el.textContent = message;
    el.className = `teacher-panel-message ${type}`;
};

const closePanel = () => {
    document.getElementById(panelId)?.remove();
    restoreGameKeyboard();
};

const startTeacherAcademy = () => {
    document.querySelectorAll(`#${panelId}, .teacher-panel-overlay`).forEach(element => {
        element.innerHTML = '';
        element.remove();
    });
    restoreGameKeyboard();
    const gameOverlay = document.getElementById('ui-overlay');
    if (gameOverlay) {
        gameOverlay.innerHTML = '';
        gameOverlay.style.pointerEvents = 'none';
    }
    enterTeacherTestMode();
    if (window.phaserGame?.scene) {
        window.phaserGame.scene.start('HubScene');
    } else {
        const activeScenes = window.phaserGame?.scene.getScenes(true) || [];
        activeScenes[0]?.scene.start('HubScene');
    }
};

const renderTeacherPanel = async () => {
    const root = document.getElementById(panelId);
    if (!root) return;
    const teacher = getLocalTeacher();
    root.innerHTML = `
        <div class="teacher-panel-card teacher-panel-wide">
            <button class="teacher-panel-close" id="teacher-panel-close" type="button" aria-label="Öğretmen panelini kapat">×</button>
            <div class="teacher-panel-heading">
                <div class="teacher-panel-brand"><div class="teacher-octopus-avatar" aria-label="Bilgiç Ahtapot">🐙<span>📚</span></div><div><span class="teacher-panel-kicker">ÖĞRETMEN PANELİ</span><h2>Akademi sınıf yönetimi</h2></div></div>
                <div class="teacher-panel-account">${teacher?.displayName || teacher?.email || 'Öğretmen'}</div>
            </div>
            <div id="teacher-panel-message" class="teacher-panel-message"></div>
            <button id="teacher-panel-guide" class="teacher-guide-link" type="button">📘 Öğretmen Kılavuzunu Aç</button>
            <div class="teacher-panel-grid">
                ${teacher?.role === 'admin' ? `
                <section class="teacher-panel-section teacher-students-section">
                    <h3>Yönetici görünümü: öğretmenler</h3>
                    <div id="admin-teachers-list" class="teacher-students-list">Yükleniyor...</div>
                </section>` : ''}
                <form id="teacher-create-student-form" class="teacher-panel-section">
                    <h3>Yeni öğrenci ekle</h3>
                    <p>Kod adı ve geçici öğrenci parolası oluşturun. Parola güvenli biçimde Firebase Authentication’da tutulur.</p>
                    <label>Kod adı<input id="teacher-new-codename" class="cyber-input" maxlength="20" required /></label>
                    <label>Öğrenci parolası<input id="teacher-new-password" class="cyber-input" type="password" minlength="6" required /></label>
                    <button class="cyber-button" type="submit">ÖĞRENCİ OLUŞTUR</button>
                </form>
                <form id="teacher-reset-student-form" class="teacher-panel-section">
                    <h3>Öğrenci parolasını güncelle</h3>
                    <p>Öğrenci parolasını unuttuğunda yeni bir geçici parola belirleyin.</p>
                    <label>Kod adı<input id="teacher-reset-codename" class="cyber-input" maxlength="20" required /></label>
                    <label>Yeni parola<input id="teacher-reset-password" class="cyber-input" type="password" minlength="6" required /></label>
                    <button class="cyber-button" type="submit">PAROLAYI GÜNCELLE</button>
                </form>
                <section class="teacher-panel-section teacher-students-section">
                    <h3>Öğrenci gelişimleri</h3>
                    <div id="teacher-students-list" class="teacher-students-list">Yükleniyor...</div>
                </section>
            </div>
            <div class="teacher-panel-actions">
                <button id="teacher-enter-academy" class="cyber-button" type="button">🎮 AKADEMİYE GİR VE TEST ET</button>
                <button id="teacher-panel-logout" class="header-button logout">ÖĞRETMEN OTURUMUNU KAPAT</button>
            </div>
        </div>
    `;

    document.getElementById('teacher-panel-close').onclick = closePanel;
    document.getElementById('teacher-panel-guide').onclick = () => document.getElementById('btn-teacher-guide')?.click();
    document.getElementById('teacher-enter-academy').onclick = () => {
        startTeacherAcademy();
    };
    document.getElementById('teacher-panel-logout').onclick = async () => {
        exitTeacherTestMode();
        await teacherLogout();
        window.dispatchEvent(new CustomEvent('teacher-auth-changed'));
        closePanel();
    };

    document.getElementById('teacher-create-student-form').onsubmit = async (event) => {
        event.preventDefault();
        try {
            await createStudentForTeacher(
                document.getElementById('teacher-new-codename').value,
                document.getElementById('teacher-new-password').value
            );
            showMessage('Öğrenci oluşturuldu ve sınıfınıza eklendi.', 'success');
            await loadStudents();
            event.target.reset();
        } catch (error) { showMessage(error.message || 'Öğrenci oluşturulamadı.', 'error'); }
    };

    document.getElementById('teacher-reset-student-form').onsubmit = async (event) => {
        event.preventDefault();
        try {
            await resetStudentPassword(
                document.getElementById('teacher-reset-codename').value,
                document.getElementById('teacher-reset-password').value
            );
            showMessage('Öğrenci parolası güncellendi.', 'success');
            event.target.reset();
        } catch (error) { showMessage(error.message || 'Parola güncellenemedi.', 'error'); }
    };

    await loadStudents();
    if (teacher?.role === 'admin') await loadTeachers();
};

const loadStudents = async () => {
    const list = document.getElementById('teacher-students-list');
    if (!list) return;
    try {
        const result = await getTeacherStudents();
        const students = result.data?.students || [];
        list.innerHTML = students.length ? students.map((student, index) => `
            <div class="teacher-student-card">
            <button type="button" class="teacher-student-button" data-student-index="${index}">
                <div><strong>${student.codename}</strong><small>${student.completedGames?.length || 0} / ${ACADEMY_GAMES.length} etkinlik tamamlandı</small></div>
                <b>${student.xp || 0} XP</b>
            </button>
            <button type="button" class="header-button logout" data-delete-student="${index}" title="Öğrenciyi sınıftan kaldır">SİL</button>
            </div>
        `).join('') : '<p class="teacher-empty-state">Henüz sınıfınıza öğrenci eklenmedi.</p>';
        list.querySelectorAll('[data-student-index]').forEach(card => {
            card.onclick = () => showStudentDetails(students[Number(card.dataset.studentIndex)]);
        });
        list.querySelectorAll('[data-delete-student]').forEach(button => {
            button.onclick = async (event) => {
                event.stopPropagation();
                const student = students[Number(button.dataset.deleteStudent)];
                if (!student || !window.confirm(`${student.codename} öğrencisi sınıfınızdan kaldırılsın mı?`)) return;
                try {
                    await deleteStudentForTeacher(student.codename);
                    showMessage(`${student.codename} sınıftan kaldırıldı.`, 'success');
                    await loadStudents();
                } catch (error) {
                    showMessage(error.message || 'Öğrenci silinemedi.', 'error');
                }
            };
        });
    } catch (error) {
        list.innerHTML = '<p class="teacher-empty-state">Öğrenci listesi yüklenemedi. Firebase Functions dağıtımını kontrol edin.</p>';
    }
};

const showStudentDetails = (student) => {
    const root = document.getElementById(panelId);
    if (!root || !student) return;
    const completed = student.completedGames || [];
    const activityRows = ACADEMY_GAMES.map(game => {
        const completedGame = completed.includes(game.scene);
        const best = student.bestGameScores?.[game.scene] ?? student.gameScores?.[game.scene] ?? 0;
        const plays = student.playCounts?.[game.scene] || 0;
        return `<div class="student-activity-row"><span>${game.name}</span><b>${completedGame ? 'Tamamlandı' : 'Bekliyor'}</b><small>${best} puan · ${plays} oynama</small></div>`;
    }).join('');
    const detail = document.createElement('div');
    detail.className = 'student-detail-overlay';
    detail.innerHTML = `
        <div class="student-detail-card">
            <button class="teacher-panel-close" type="button" aria-label="Öğrenci raporunu kapat">×</button>
            <div class="student-detail-avatar">🐙📚</div>
            <h2>${student.codename} gelişim raporu</h2>
            <div class="student-detail-stats">
                <div><small>Toplam XP</small><strong>${student.xp || 0}</strong></div>
                <div><small>Seviye</small><strong>${student.level || 1}</strong></div>
                <div><small>Tamamlanan</small><strong>${completed.length} / ${ACADEMY_GAMES.length}</strong></div>
            </div>
            <h3>Etkinlik ayrıntıları</h3>
            <div class="student-activity-list">${activityRows}</div>
        </div>
    `;
    detail.querySelector('.teacher-panel-close').onclick = () => detail.remove();
    root.appendChild(detail);
};

const loadTeachers = async () => {
    const list = document.getElementById('admin-teachers-list');
    if (!list) return;
    try {
        const result = await getAdminTeachers();
        const teachers = result.data?.teachers || [];
        list.innerHTML = teachers.length ? teachers.map(teacher => `
            <div class="teacher-student-card">
                <div><strong>${teacher.displayName || 'Öğretmen'}</strong><small>${teacher.email}</small></div>
                <b>${teacher.role === 'admin' ? 'YÖNETİCİ' : 'ÖĞRETMEN'}</b>
            </div>
        `).join('') : '<p class="teacher-empty-state">Henüz öğretmen kaydı yok.</p>';
    } catch (error) {
        list.innerHTML = '<p class="teacher-empty-state">Öğretmen listesi yüklenemedi.</p>';
    }
};

const renderAuth = () => {
    const root = document.getElementById(panelId);
    if (!root) return;
    root.innerHTML = `
        <div class="teacher-panel-card">
            <button class="teacher-panel-close" id="teacher-panel-close" type="button" aria-label="Öğretmen girişini kapat">×</button>
            <div class="teacher-panel-heading"><div><span class="teacher-panel-kicker">SİBER GÜVENLİK AKADEMİSİ</span><h2>Öğretmen girişi</h2></div></div>
            <div class="teacher-auth-tabs"><button id="teacher-login-tab" class="active">Giriş yap</button><button id="teacher-register-tab">Kayıt ol</button></div>
            <form id="teacher-auth-form" class="teacher-auth-form">
                <label>Ad soyad<input id="teacher-name" class="cyber-input" autocomplete="name" /></label>
                <label>E-posta<input id="teacher-email" class="cyber-input" type="email" autocomplete="email" required /></label>
                <small class="teacher-email-note">Şifre yenileme bağlantısı yalnızca kayıt olurken kullandığınız e-posta adresine gönderilir.</small>
                <label>Parola<input id="teacher-password" class="cyber-input" type="password" minlength="6" autocomplete="current-password" required /></label>
                <button class="cyber-button" id="teacher-auth-submit" type="submit">ÖĞRETMEN GİRİŞİ</button>
                <button class="teacher-link-button" id="teacher-forgot-password" type="button">Şifremi unuttum</button>
                <div id="teacher-panel-message" class="teacher-panel-message"></div>
            </form>
        </div>
    `;
    let registerMode = false;
    const nameInput = document.getElementById('teacher-name');
    const submit = document.getElementById('teacher-auth-submit');
    const loginTab = document.getElementById('teacher-login-tab');
    const registerTab = document.getElementById('teacher-register-tab');
    const setMode = (isRegister) => {
        registerMode = isRegister;
        nameInput.style.display = isRegister ? 'block' : 'none';
        submit.textContent = isRegister ? 'KAYIT OL VE E-POSTAYI DOĞRULA' : 'ÖĞRETMEN GİRİŞİ';
        loginTab.classList.toggle('active', !isRegister);
        registerTab.classList.toggle('active', isRegister);
    };
    setMode(false);
    loginTab.onclick = () => setMode(false);
    registerTab.onclick = () => setMode(true);
    document.getElementById('teacher-panel-close').onclick = closePanel;
    document.getElementById('teacher-auth-form').onsubmit = async (event) => {
        event.preventDefault();
        const email = document.getElementById('teacher-email').value;
        const password = document.getElementById('teacher-password').value;
        try {
            if (registerMode) {
                await teacherRegister(email, password, nameInput.value);
                showMessage('Kayıt oluşturuldu. E-posta adresinize gelen doğrulama bağlantısını açıp giriş yapın.', 'success');
            } else {
                await teacherLogin(email, password);
                window.dispatchEvent(new CustomEvent('teacher-auth-changed'));
                startTeacherAcademy();
            }
        } catch (error) {
            const messages = {
                EMAIL_NOT_VERIFIED: 'E-posta adresinizi doğrulayın. Yeni doğrulama bağlantısı gönderildi.',
                TEACHER_ROLE_REQUIRED: 'Bu hesap öğretmen hesabı olarak tanımlı değil.',
                'auth/invalid-credential': 'E-posta veya parola hatalı. Kayıt olurken kullandığınız bilgileri birebir kontrol edin.',
                'auth/email-already-in-use': 'Bu e-posta zaten kayıtlı. Giriş yapın veya Şifremi unuttum bağlantısını kullanın.',
                'auth/operation-not-allowed': 'Firebase Authentication’da E-posta/Parola sağlayıcısı etkin değil.',
                'auth/too-many-requests': 'Çok fazla deneme yapıldı. Birkaç dakika bekleyip tekrar deneyin.'
            };
            const errorKey = error.code || error.message;
            showMessage(messages[errorKey] || error.message || 'İşlem tamamlanamadı.', 'error');
        }
    };
    document.getElementById('teacher-forgot-password').onclick = async () => {
        const email = document.getElementById('teacher-email').value;
        if (!email) return showMessage('Önce e-posta adresinizi yazın.', 'error');
        try { await requestTeacherPasswordReset(email); showMessage('Şifre yenileme bağlantısı e-posta adresinize gönderildi.', 'success'); }
        catch (error) {
            const messages = {
                'auth/user-not-found': 'Bu e-posta ile kayıtlı öğretmen hesabı bulunamadı.',
                'auth/invalid-email': 'Geçerli bir e-posta adresi yazın.',
                'auth/too-many-requests': 'Çok fazla deneme yapıldı. Birkaç dakika bekleyip tekrar deneyin.'
            };
            showMessage(messages[error.code] || error.message || 'Şifre yenileme e-postası gönderilemedi.', 'error');
        }
    };
};

export const openTeacherPanel = () => {
    suspendGameKeyboard();
    document.getElementById(panelId)?.remove();
    const root = document.createElement('div');
    root.id = panelId;
    root.className = 'teacher-panel-overlay';
    document.body.appendChild(root);
    if (getLocalTeacher()) renderTeacherPanel();
    else renderAuth();
};

