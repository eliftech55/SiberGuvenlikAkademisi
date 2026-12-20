import {
    addExistingStudentForTeacher,
    createStudentForTeacher,
    getAdminTeachers,
    getLocalTeacher,
    getTeacherStudents,
    migrateStudentPasswords,
    requestTeacherPasswordReset,
    resetStudentPassword,
    teacherLogin,
    teacherLogout,
    teacherRegister
} from './teacherService.js';

const panelId = 'teacher-panel-overlay';

const showMessage = (message, type = 'info') => {
    const el = document.getElementById('teacher-panel-message');
    if (!el) return;
    el.textContent = message;
    el.className = `teacher-panel-message ${type}`;
};

const closePanel = () => document.getElementById(panelId)?.remove();

const renderTeacherPanel = async () => {
    const root = document.getElementById(panelId);
    if (!root) return;
    const teacher = getLocalTeacher();
    root.innerHTML = `
        <div class="teacher-panel-card teacher-panel-wide">
            <button class="teacher-panel-close" id="teacher-panel-close">&times;</button>
            <div class="teacher-panel-heading">
                <div><span class="teacher-panel-kicker">ÖĞRETMEN PANELİ</span><h2>Akademi sınıf yönetimi</h2></div>
                <div class="teacher-panel-account">${teacher?.displayName || teacher?.email || 'Öğretmen'}</div>
            </div>
            <div id="teacher-panel-message" class="teacher-panel-message"></div>
            <div class="teacher-migration-box">
                <b>Eski öğrenci hesapları</b>
                <span>Önceden oluşturulan öğrenci profillerinin Firebase hesabını oluşturur ve parolalarını 123456 yapar.</span>
                <button id="teacher-migrate-students" class="header-button">ESKİ ÖĞRENCİLERİ 123456 YAP</button>
            </div>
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
                <form id="teacher-add-student-form" class="teacher-panel-section">
                    <h3>Mevcut öğrenciyi ekle</h3>
                    <p>Kullanıcı adını bildiğiniz öğrenciyi sınıf listenize bağlayın.</p>
                    <label>Öğrenci kod adı<input id="teacher-existing-codename" class="cyber-input" maxlength="20" required /></label>
                    <button class="cyber-button" type="submit">SINIFIMA EKLE</button>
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
            <div class="teacher-panel-actions"><button id="teacher-panel-logout" class="header-button logout">ÖĞRETMEN OTURUMUNU KAPAT</button></div>
        </div>
    `;

    document.getElementById('teacher-panel-close').onclick = closePanel;
    document.getElementById('teacher-panel-logout').onclick = async () => {
        await teacherLogout();
        window.dispatchEvent(new CustomEvent('teacher-auth-changed'));
        closePanel();
    };
    document.getElementById('teacher-migrate-students').onclick = async () => {
        if (!confirm('Eski öğrenci hesaplarının parolaları 123456 olarak güncellensin mi?')) return;
        try {
            const result = await migrateStudentPasswords();
            const updated = result.data?.updated || 0;
            const skipped = result.data?.skipped || 0;
            showMessage(`${updated} eski öğrenci hesabı 123456 yapıldı.${skipped ? ` ${skipped} hesap zaten parola hesabı olduğu için atlandı.` : ''}`, 'success');
            await loadStudents();
        } catch (error) {
            showMessage(error.message || 'Eski öğrenci hesapları güncellenemedi.', 'error');
        }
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

    document.getElementById('teacher-add-student-form').onsubmit = async (event) => {
        event.preventDefault();
        try {
            await addExistingStudentForTeacher(document.getElementById('teacher-existing-codename').value);
            showMessage('Mevcut öğrenci sınıfınıza eklendi.', 'success');
            await loadStudents();
            event.target.reset();
        } catch (error) { showMessage(error.message || 'Öğrenci eklenemedi.', 'error'); }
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
        list.innerHTML = students.length ? students.map(student => `
            <div class="teacher-student-card">
                <div><strong>${student.codename}</strong><small>${student.completedGames?.length || 0} / 10 etkinlik tamamlandı</small></div>
                <b>${student.xp || 0} XP</b>
            </div>
        `).join('') : '<p class="teacher-empty-state">Henüz sınıfınıza öğrenci eklenmedi.</p>';
    } catch (error) {
        list.innerHTML = '<p class="teacher-empty-state">Öğrenci listesi yüklenemedi. Firebase Functions dağıtımını kontrol edin.</p>';
    }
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
            <button class="teacher-panel-close" id="teacher-panel-close">&times;</button>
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
                await renderTeacherPanel();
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
    document.getElementById(panelId)?.remove();
    const root = document.createElement('div');
    root.id = panelId;
    root.className = 'teacher-panel-overlay';
    document.body.appendChild(root);
    if (getLocalTeacher()) renderTeacherPanel();
    else renderAuth();
};

