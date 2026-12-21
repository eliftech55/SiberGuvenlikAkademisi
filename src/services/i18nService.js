import { settingsService } from './settingsService.js';

const STRINGS = {
    tr: {
        appTitle: 'Siber Güvenlik Akademisi',
        bannerTitle: '🛡️ SİBER GÜVENLİK AKADEMİSİ',
        skipToMain: 'Oyun alanına atla',
        studentLabel: '⚙️ ÖĞRENCİ:',
        guestName: 'Aday',
        xpLabel: 'XP:',
        backToCampus: '🏠 KAMPÜSE DÖN',
        menuBtn: '☰ MENÜ ▾',
        menuBtnLabel: 'Akademi menüsünü aç veya kapat',
        activitiesBtn: '🎮 Etkinlikler',
        loginRequiredBanner: '🔒 Üye Girişi Gerekli',
        loginRequiredMsg: 'Etkinliklere ve akademiye girmek için önce üye girişi yapmalısınız.',
        howToPlay: '❓ NASIL OYNANIR?',
        glossaryBtn: '📖 Sözlük',
        rememberCardBtn: '🪪 Özet Kartları',
        teamBtn: '👥 Takım Modu',
        teamBtnPassive: '👥 Takım Modu (Pasif)',
        teamBtnActive: '👥 Takım Modu (Aktif)',
        teamStatusPassiveNote: 'Durum: Pasif — Tek kişilik oyun aktif. İstersen yukarıdan aktifleştirebilirsin.',
        teamStatusActiveNote: 'Durum: Aktif — İki oyuncu sırayla oynuyor.',
        manifestBtn: '📜 Lisanslar',
        a11yBtn: '♿ Erişim',
        langMenuBtn: '🌐 Dil: Türkçe (TR)',
        teacherPanelBtn: '👩‍🏫 ÖĞRETMEN PANELİ',
        teacherGuideBtn: '👩‍🏫 ÖĞRETMEN KILAVUZU',
        logoutBtn: 'OTURUMU KAPAT',
        logoutConfirm: 'Oturumu kapatıp karakter seçim ekranına dönmek istediğinize emin misiniz?',
        langToggleTitle: 'Dili Türkçe / İngilizce olarak değiştir',
        understandStart: 'ANLADIM, BAŞLA!',
        modalTitleProfile: 'AKADEMİ KARNESİ, ROZETLER & LİDERLİK',
        tabReport: '📜 Akademi Karnesi',
        tabBadges: '🏅 Rozetlerim',
        tabLeaderboard: '🏆 Liderlik & Karakter',
        statStudent: 'Öğrenci',
        statCompleted: 'Tamamlanan Etkinlik',
        statAvgSuccess: 'Başarı Ortalaması',
        statBadges: 'Kazanılan Rozet',
        outcomePrefix: 'Kazanım:',
        completedLabel: 'Tamamlandı',
        notPlayedLabel: '%0 (Henüz Oynanmadı)',
        successSuffix: 'Başarı',
        targetScoreLabel: 'Hedef Puan:',
        bestScoreSummary: 'En İyi: {best}/{max} · Toplanan: {total} Puan ({count}x)',
        prevSessionCompleted: 'Önceki oturumda tamamlandı (tekrar oynayarak puanı kaydet)',
        badgeEarnedText: '🏅 Rozet Kazanıldı:',
        badgeLockedText: '🔒 Beklenen Rozet:',
        badgesHeading: 'Oyun Rozetleri',
        badgesDesc: 'Henüz kazanılmayan rozetler soluk görünür; oyunu tamamladığında parlaklaşır ve kazandıran beceri görünür.',
        createCustomBadge: '+ Oyuna Özel Rozet Oluştur',
        badgeChooseGame: 'Oyun Seç',
        badgeIconLabel: 'Simge',
        badgeNameLabel: 'Rozet Adı',
        badgeSkillLabel: 'Kazanılan Beceri (Neden Verildi?)',
        badgeCancel: 'İptal',
        badgeSubmit: 'Rozeti Oluştur',
        badgeUnlockedTag: '✨ KAZANILDI',
        badgeLockedTag: '🔒 KİLİTLİ',
        badgeEarnedSkillHeading: 'Kazanılan Beceri:',
        badgeNeededSkillHeading: 'Kazanmak İçin Gereken Beceri:',
        statsHeading: 'İstatistikler',
        codenameStat: 'Kod Adı:',
        totalXpStat: 'Toplam XP:',
        customizeChar: 'Karakterini Özelleştir',
        leaderboardHeading: 'Liderlik Tablosu',
        leaderboardShowMine: 'Puanımı liderlik tablosunda göster',
        leaderboardPrivacy: 'Varsayılan görünüm yalnızca kendi ilerlemeni gösterir. Seçersen kod adın ve XP’in liderlik listesinde görünür.',
        leaderboardSelfTitle: '🌱 KENDİ İLERLEMEN',
        leaderboardSelfDesc: 'Bu görünüm yalnızca senin ilerlemeni gösterir. Kod adın ve puanın genel listede paylaşılmaz.',
        leaderboardEmpty: 'Lider tablosu henüz oluşmadı.',
        hubSpeech: 'Yön tuşları ile beni yönlendirerek bir oyun seçebilirsin.',
        hubKeyboardBtn: '⌨️ Klavye ile Etkinlik Seç',
        scorePrefix: 'PUAN:',
        missionComplete: 'GÖREV TAMAMLANDI!',
        newBadgePrefix: 'YENİ ROZET:',
        // Accessibility & Low Graphics Modal
        a11yModalTitle: '♿ ERİŞİLEBİLİRLİK, GRAFİK VE DİL AYARLARI',
        a11yLead: 'Kendi ihtiyacına göre yüksek kontrast, yazı boyutu, düşük grafik performansı ve dil ayarlarını buradan özelleştirebilirsin.',
        a11yContrastLabel: 'Yüksek Kontrast Modu',
        a11yContrastDesc: 'Okunabilirliği artırmak için koyu zemin üzerinde keskin siyah-sarı-beyaz kenarlıklar ve yüksek kontrastlı metinler kullanır.',
        a11yFontLabel: 'Yazı Boyutu',
        a11yFontNormal: 'Normal',
        a11yFontLarge: 'Büyük (+%15)',
        a11yFontXLarge: 'Çok Büyük (+%30)',
        a11yLowGraphicsLabel: 'Düşük Grafik Modu',
        a11yLowGraphicsDesc: 'Arka plan dalga, kabarcık, yosun ve bulanıklık efektlerini kapatarak yavaş cihazlarda akıcı performans sağlar.',
        a11yLangLabel: 'Arayüz Dili / Language',
        a11yKeyboardTitle: '⌨️ Klavye ve Ekran Okuyucu Kısayolları',
        a11yKeyboardDesc: 'Tab / Shift+Tab ile tüm düğmeler arasında gezebilir, Enter/Space ile seçebilir, Esc ile açık pencereyi kapatabilir ve 👂 simgesiyle metinleri dinleyebilirsiniz.',
        // Manifest Modal
        manifestTitle: '📜 VARLIK & LİSANS MANİFESTOSU',
        manifestLead: 'Projede kullanılan tüm görsel varlıklar, ses efektleri, müzikler ve yazılım kütüphanelerinin kaynak, lisans ve atıf kayıtları.',
        manifestFilterAll: 'Tümü',
        manifestFilterImage: 'Görseller',
        manifestFilterAudio: 'Sesler',
        manifestFilterLibrary: 'Kütüphaneler',
        manifestSearchPlaceholder: 'Varlık, lisans veya kaynak ara...',
        manifestColAsset: 'Varlık / Kütüphane',
        manifestColType: 'Tür',
        manifestColSource: 'Kaynak / Yazar',
        manifestColLicense: 'Lisans',
        manifestColAttribution: 'Atıf & Kullanım Notu',
        manifestDownloadJson: 'Manifestoyu İndir (JSON)',
        // Summary Card Modal ("Bunu Unutma")
        rememberTitle: '🪪 "BUNU UNUTMA" ÖZET KARTI',
        rememberLead: 'Siber dünyada güvende kalmak için 10 altın kural! İstediğin zaman PNG poster olarak indirebilir veya yazdırabilirsin.',
        rememberDownloadPng: '⬇️ PNG Kart İndir',
        rememberPrintBtn: '🖨️ Yazdır / PDF',
        rememberBannerBtn: '🪪 "Bunu Unutma" Kartını İndir',
        // Glossary Modal
        glossaryTitle: '📖 SİBER GÜVENLİK TERİM SÖZLÜĞÜ (İLKOKUL & ORTAOKUL)',
        glossaryLead: 'İlkokul ve ortaokul öğrencileri için basit örnekler, günlük yaşam ipuçları ve sesli anlatımla hazırlanmış kapsamlı sözlük.',
        glossarySearchPlaceholder: 'Terim, örnek veya kategori ara (ör. Oltalama, Parola, Deepfake)...',
        // Team Mode Modal & HUD
        teamTitle: '👥 İKİLİ / TAKIM MODU',
        teamLead: 'İki arkadaş aynı cihazda sırayla oynayarak ortak takım puanı toplayabilir ve birbirinizin kararlarını tartışabilirsiniz.',
        teamEnableLabel: 'İkili / Takım Modunu Etkinleştir',
        teamNameLabel: 'Takım Adı',
        player1Label: '1. Oyuncu Adı (Kaptan)',
        player2Label: '2. Oyuncu Adı (Takım Arkadaşı)',
        teamSaveBtn: 'Takım Ayarlarını Kaydet',
        teamResetBtn: 'Takım Puanını Sıfırla',
        teamTurnPrefix: 'Sıra:',
        teamSwitchTurnBtn: '🔄 Sırayı Değiştir',
        teamHudScore: 'Takım Skoru:',
        // Login Scene
        loginHeading: 'ÖĞRENCİ GİRİŞİ',
        loginCodename: 'KOD ADI:',
        loginCodenamePlaceholder: 'Adınızı yazın...',
        loginPassword: 'ŞİFRE:',
        loginPasswordPlaceholder: 'Parolanız varsa girin',
        loginFishType: 'SEVİMLİ BALIK TÜRÜ:',
        loginFishColor: 'BALIK RENGİ:',
        loginSubmit: 'GİRİŞ YAP / BAŞLAT',
        loginTeacherAccess: '👩‍🏫 ÖĞRETMEN PANELİ',
        loginErrName: 'Lütfen kod adınızı girin.',
        loginErrPass: 'Şifre en az 6 karakter olmalıdır.',
        loginChecking: 'Hesap kontrol ediliyor...',
        loginSuccess: 'Giriş başarılı! Kampüse geçiliyor...',
        loginErrAuth: 'Kod adı veya şifre hatalı.',
        loginErrGeneric: 'Hesap açılamadı. Lütfen tekrar deneyin.',
        closeBtn: 'Kapat'
    },
    en: {
        appTitle: 'Cyber Security Academy',
        bannerTitle: '🛡️ CYBER SECURITY ACADEMY',
        skipToMain: 'Skip to game area',
        studentLabel: '⚙️ STUDENT:',
        guestName: 'Cadet',
        xpLabel: 'XP:',
        backToCampus: '🏠 CAMPUS',
        menuBtn: '☰ MENU ▾',
        menuBtnLabel: 'Open or close academy menu',
        activitiesBtn: '🎮 Activities',
        loginRequiredBanner: '🔒 Member Login Required',
        loginRequiredMsg: 'Please sign in first to access academy activities.',
        howToPlay: '❓ HOW TO PLAY',
        glossaryBtn: '📖 Glossary',
        rememberCardBtn: '🪪 Summary Cards',
        teamBtn: '👥 Team Mode',
        teamBtnPassive: '👥 Team Mode (Off)',
        teamBtnActive: '👥 Team Mode (Active)',
        teamStatusPassiveNote: 'Status: Inactive — Solo play active. Check the box above if you want to play in pairs.',
        teamStatusActiveNote: 'Status: Active — Two players alternate turns.',
        manifestBtn: '📜 Licenses',
        a11yBtn: '♿ Accessibility',
        langMenuBtn: '🌐 Language: English (EN)',
        teacherPanelBtn: '👩‍🏫 TEACHER PANEL',
        teacherGuideBtn: '👩‍🏫 TEACHER GUIDE',
        logoutBtn: 'LOG OUT',
        logoutConfirm: 'Are you sure you want to log out and return to the character selection screen?',
        langToggleTitle: 'Switch language between Turkish and English',
        understandStart: 'GOT IT, START!',
        modalTitleProfile: 'ACADEMY REPORT CARD, BADGES & LEADERBOARD',
        tabReport: '📜 Report Card',
        tabBadges: '🏅 My Badges',
        tabLeaderboard: '🏆 Leaderboard & Avatar',
        statStudent: 'Student',
        statCompleted: 'Completed Activities',
        statAvgSuccess: 'Average Success',
        statBadges: 'Earned Badges',
        outcomePrefix: 'Learning Outcome:',
        completedLabel: 'Completed',
        notPlayedLabel: '0% (Not Played Yet)',
        successSuffix: 'Success',
        targetScoreLabel: 'Target Score:',
        bestScoreSummary: 'Best: {best}/{max} · Total: {total} pts ({count}x)',
        prevSessionCompleted: 'Completed earlier (replay to record detailed score)',
        badgeEarnedText: '🏅 Badge Earned:',
        badgeLockedText: '🔒 Upcoming Badge:',
        badgesHeading: 'Activity Badges',
        badgesDesc: 'Locked badges appear dimmed; once you finish an activity the badge lights up and shows the skill you mastered.',
        createCustomBadge: '+ Create Custom Badge',
        badgeChooseGame: 'Select Activity',
        badgeIconLabel: 'Icon',
        badgeNameLabel: 'Badge Name',
        badgeSkillLabel: 'Mastered Skill (Why Awarded?)',
        badgeCancel: 'Cancel',
        badgeSubmit: 'Create Badge',
        badgeUnlockedTag: '✨ EARNED',
        badgeLockedTag: '🔒 LOCKED',
        badgeEarnedSkillHeading: 'Skill Mastered:',
        badgeNeededSkillHeading: 'Skill Required to Unlock:',
        statsHeading: 'Statistics',
        codenameStat: 'Codename:',
        totalXpStat: 'Total XP:',
        customizeChar: 'Customize Your Fish',
        leaderboardHeading: 'Leaderboard',
        leaderboardShowMine: 'Show my score on the public leaderboard',
        leaderboardPrivacy: 'By default only your own progress is visible. Enable to share your codename and XP with the leaderboard.',
        leaderboardSelfTitle: '🌱 YOUR PROGRESS',
        leaderboardSelfDesc: 'This view only displays your own progress. Your codename and score are kept private.',
        leaderboardEmpty: 'Leaderboard is empty so far.',
        hubSpeech: 'Guide me with the arrow keys or Tab to pick an activity!',
        hubKeyboardBtn: '⌨️ Keyboard Activity Launcher',
        scorePrefix: 'SCORE:',
        missionComplete: 'MISSION COMPLETE!',
        newBadgePrefix: 'NEW BADGE:',
        a11yModalTitle: '♿ ACCESSIBILITY, GRAPHICS & LANGUAGE',
        a11yLead: 'Customize high contrast, text scaling, low graphics performance mode, and language settings anytime.',
        a11yContrastLabel: 'High Contrast Mode',
        a11yContrastDesc: 'Uses sharp black, yellow, and white high-contrast borders and text for maximum readability.',
        a11yFontLabel: 'Text Size',
        a11yFontNormal: 'Normal',
        a11yFontLarge: 'Large (+15%)',
        a11yFontXLarge: 'Extra Large (+30%)',
        a11yLowGraphicsLabel: 'Low Graphics Mode',
        a11yLowGraphicsDesc: 'Disables background bubbles, swaying seaweeds, parallax scrolling, and blur effects for smoother performance on slower devices.',
        a11yLangLabel: 'Interface Language / Dil',
        a11yKeyboardTitle: '⌨️ Keyboard & Screen Reader Shortcuts',
        a11yKeyboardDesc: 'Press Tab / Shift+Tab to move focus, Enter/Space to activate, Esc to close dialogs, and click 👂 to listen to any text.',
        manifestTitle: '📜 ASSET & LICENSE MANIFEST',
        manifestLead: 'Complete source, license, and attribution registry for every image, audio file, and library used in CyberAcademyQuest.',
        manifestFilterAll: 'All',
        manifestFilterImage: 'Images',
        manifestFilterAudio: 'Audio',
        manifestFilterLibrary: 'Libraries',
        manifestSearchPlaceholder: 'Search asset, license, or source...',
        manifestColAsset: 'Asset / Library',
        manifestColType: 'Type',
        manifestColSource: 'Source / Author',
        manifestColLicense: 'License',
        manifestColAttribution: 'Attribution & Usage Note',
        manifestDownloadJson: 'Download Manifest (JSON)',
        rememberTitle: '🪪 "DON\'T FORGET" SUMMARY CARD',
        rememberLead: '10 golden rules for staying safe online! Download as a PNG poster or print/save as PDF anytime.',
        rememberDownloadPng: '⬇️ Download PNG Card',
        rememberPrintBtn: '🖨️ Print / PDF',
        rememberBannerBtn: '🪪 Download "Don\'t Forget" Card',
        glossaryTitle: '📖 CYBERSECURITY GLOSSARY (PRIMARY & MIDDLE SCHOOL)',
        glossaryLead: 'Kid-friendly explanations, real-life examples, CyberFish safety tips, and read-aloud audio for primary and middle school students.',
        glossarySearchPlaceholder: 'Search term, example, or category (e.g. Phishing, Password, Deepfake)...',
        teamTitle: '👥 PAIR / TEAM MODE',
        teamLead: 'Play together on the same device! Take turns solving challenges, discuss each decision, and earn team points.',
        teamEnableLabel: 'Enable Pair / Team Mode',
        teamNameLabel: 'Team Name',
        player1Label: 'Player 1 Name (Captain)',
        player2Label: 'Player 2 Name (Partner)',
        teamSaveBtn: 'Save Team Settings',
        teamResetBtn: 'Reset Team Score',
        teamTurnPrefix: 'Turn:',
        teamSwitchTurnBtn: '🔄 Switch Turn',
        teamHudScore: 'Team Score:',
        loginHeading: 'STUDENT LOGIN',
        loginCodename: 'CODENAME:',
        loginCodenamePlaceholder: 'Enter your codename...',
        loginPassword: 'PASSWORD:',
        loginPasswordPlaceholder: 'Enter password if registered',
        loginFishType: 'CUTE FISH MODEL:',
        loginFishColor: 'FISH COLOR:',
        loginSubmit: 'LOG IN / START',
        loginTeacherAccess: '👩‍🏫 TEACHER PANEL',
        loginErrName: 'Please enter your codename.',
        loginErrPass: 'Password must be at least 6 characters.',
        loginChecking: 'Checking account...',
        loginSuccess: 'Login successful! Entering campus...',
        loginErrAuth: 'Incorrect codename or password.',
        loginErrGeneric: 'Could not open account. Please try again.',
        closeBtn: 'Close'
    }
};

export const GAME_EN_META = {
    EmailSimulator: {
        name: 'Secure Email Simulator',
        badgeName: 'Email Expert',
        learningOutcome: 'Applies valid email address rules (ASCII only, no Turkish characters) and distinguishes legitimate messages from phishing emails.',
        badgeSkill: 'Awarded for mastering email safety and detecting phishing messages.',
        rememberRule: 'Never use special non-English letters in email addresses; verify sender domain & links before trusting.'
    },
    PrivacyConfigurator: {
        name: 'Privacy Configurator',
        badgeName: 'Privacy Pro',
        learningOutcome: 'Configures social media privacy settings safely and protects personal data such as location, phone, and passwords.',
        badgeSkill: 'Awarded for locking down privacy settings and protecting personal information.',
        rememberRule: 'Keep location, phone, address, and school private; enable 2FA and think before posting.'
    },
    URLSurf: {
        name: 'URL Surf Game',
        badgeName: 'URL Inspector',
        learningOutcome: 'Inspects URL structures and distinguishes trusted HTTPS websites from deceptive domains and harmful extensions.',
        badgeSkill: 'Awarded for analyzing web URLs and spotting fake or harmful links.',
        rememberRule: 'Check for https:// and read the full domain carefully — beware lookalike spellings and .xyz/.tk/.exe links.'
    },
    PhishingPuzzle: {
        name: 'Phishing Hunter',
        badgeName: 'Phishing Hunter',
        learningOutcome: 'Quickly identifies secure HTTPS resources while avoiding insecure HTTP and phishing traps.',
        badgeSkill: 'Awarded for spotting phishing traps and choosing safe connections.',
        rememberRule: 'Pause before clicking urgent prizes or fake login links; prefer verified HTTPS sites.'
    },
    TreasurePassword: {
        name: 'Treasure Password',
        badgeName: 'Password Warden',
        learningOutcome: 'Creates unique, 8+ character passwords combining uppercase, lowercase, digits, and symbols without sequences or dates.',
        badgeSkill: 'Awarded for crafting unbreakable, unique passwords.',
        rememberRule: 'Use 8+ mixed characters (upper, lower, number, symbol) — never reuse passwords or include 123/birth years.'
    },
    SocialEng: {
        name: 'Social Engineering',
        badgeName: 'Social Detective',
        learningOutcome: 'Recognizes social engineering tactics such as urgency pressure, fake prizes, impersonation, and password requests.',
        badgeSkill: 'Awarded for detecting social engineering and online manipulation.',
        rememberRule: 'Even if a message claims to be a friend or authority, never share passwords or personal codes.'
    },
    MalwareFirewall: {
        name: 'Malware Cleanup',
        badgeName: 'Firewall Guardian',
        learningOutcome: 'Separates risky file extensions (.exe, .bat, .scr, .zip) from safe files to keep systems malware-free.',
        badgeSkill: 'Awarded for identifying dangerous file extensions and protecting systems.',
        rememberRule: 'Do not open suspicious .exe, .bat, .scr, or unknown .zip downloads.'
    },
    CyberBullying: {
        name: 'Coral Reef: Cyberbullying',
        badgeName: 'Coral Reef Guardian',
        learningOutcome: 'Recognizes cyberbullying, supports peers, saves evidence screenshots, blocks abusers, and notifies trusted adults.',
        badgeSkill: 'Awarded for taking safe and supportive action against cyberbullying.',
        rememberRule: 'Never join cyberbullying or retaliate: save evidence, block the bully, support peers, and tell a trusted adult.'
    },
    LicenseTypes: {
        name: 'Treasure Island: License Types',
        badgeName: 'License Navigator',
        learningOutcome: 'Reads Copyright (©), Creative Commons (BY, NC, SA, ND, CC0), MIT, and GPL rules to reuse media and code ethically.',
        badgeSkill: 'Awarded for reading software & media licenses and giving proper credit.',
        rememberRule: 'Respect © and Creative Commons tags (BY=credit, NC=no commercial, SA=share alike, ND=no edits).'
    },
    AIAwareness: {
        name: 'Reflection Bay: AI Awareness',
        badgeName: 'AI Guardian',
        learningOutcome: 'Questions AI-generated media and claims, verifies sources independently, protects privacy, and discloses AI usage.',
        badgeSkill: 'Awarded for questioning, verifying, and responsibly using AI content.',
        rememberRule: 'Verify AI claims and deepfakes with trusted sources, never feed private data to chatbots, and disclose AI use.'
    }
};

export const GAME_TR_RULES = {
    EmailSimulator: 'E-posta adresinde Türkçe karakter (ç,ğ,ı,ö,ş,ü) kullanma; gönderen adresini ve bağlantıyı mutlaka kontrol et.',
    PrivacyConfigurator: 'Konum, telefon, ev adresi ve okul bilgini gizli tut; iki adımlı doğrulamayı aç, paylaşmadan önce düşün.',
    URLSurf: 'Güvenilir siteler https:// ile başlar; sahte alan adları ve .xyz, .tk, .exe uzantılarına dikkat et.',
    PhishingPuzzle: 'Acil ödül veya hesap kapatma tuzaklarına kanma; yalnızca doğrulanmış güvenli bağlantıları seç.',
    TreasurePassword: 'En az 8 karakterli; büyük/küçük harf, rakam ve özel simge içeren benzersiz şifreler oluştur (123 ve doğum yılı yok).',
    SocialEng: 'Tanıdık gibi davranan veya acele ettiren hiç kimseye şifre, kimlik ya da onay kodu gönderme.',
    MalwareFirewall: 'Bilinmeyen .exe, .bat, .scr veya şüpheli .zip dosyalarını indirme ve çalıştırma.',
    CyberBullying: 'Zorbalığa karşılık verme; arkadaşını destekle, ekran görüntüsüyle kanıt al, engelle ve yetişkine bildir.',
    LicenseTypes: 'Eserlerin © ve Creative Commons (BY=atıf, NC=ticari yasak, SA=aynı paylaşım, ND=değişiklik yok) kurallarına uy.',
    AIAwareness: 'Yapay zekâ görsel/ses/metinlerini başka kaynaklardan doğrula, kişisel veri paylaşma ve AI kullandığını belirt.'
};

export function t(key, vars = {}) {
    const lang = settingsService.getLang();
    const table = STRINGS[lang] || STRINGS.tr;
    let str = table[key] ?? STRINGS.tr[key] ?? key;
    Object.entries(vars).forEach(([k, v]) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    });
    return str;
}

export function getInstructionsMap(lang = settingsService.getLang()) {
    if (lang === 'en') {
        return {
            HubScene: {
                title: 'Academy Campus',
                body: `<p>Welcome to Cyber Security Academy! Swim around campus and pick your missions.</p><ul><li><b>Move:</b> Use Arrow keys or W, A, S, D to swim (or use the Keyboard Launcher).</li><li><b>Missions:</b> Touch the glowing baits to start any mini-game.</li></ul>`
            },
            MalwareFirewall: {
                title: 'Malware Cleanup',
                body: `<p>Clean up malicious files invading the ocean!</p><ul><li><b>Control:</b> Guide the fish with your mouse cursor.</li><li><b>Vacuum:</b> Click or press Space to sweep harmful files (.exe, .bat, .scr, .zip).</li><li><b>Caution:</b> Avoid sweeping safe files or letting malware escape.</li></ul>`
            },
            SocialEng: {
                title: 'Social Engineering Analysis',
                body: `<p>Spot hidden traps inside incoming phone messages.</p><ul><li><b>Analyze:</b> Carefully read both the sender and message content.</li><li><b>Decide:</b> Press "SUSPICIOUS" for traps or "TRUSTED" for safe messages.</li><li><b>Score:</b> Each correct analysis awards 50 XP.</li></ul>`
            },
            TreasurePassword: {
                title: 'Treasure Password',
                body: `<p>Protect treasure chests with unbreakable passwords!</p><ul><li><b>Lock:</b> Click each chest to set a password.</li><li><b>Strong Password:</b> At least 8 characters with uppercase, lowercase, number, and symbol.</li><li><b>Rule:</b> Avoid sequences (123, abc), years, or previously used passwords.</li></ul>`
            },
            URLSurf: {
                title: 'URL Surf Game',
                body: `<p>Blast harmful URLs while letting safe sites swim free!</p><ul><li><b>Red-Bordered URLs:</b> Harmful or deceptive fake sites. Press Space to fire your laser.</li><li><b>Green-Bordered URLs:</b> Trusted sites starting with <b>https://</b>. Do not shoot them!</li><li><b>Move:</b> Use Arrow keys or W, A, S, D. Avoid bumping into fish.</li></ul>`
            },
            EmailSimulator: {
                title: 'Secure Email Simulator',
                body: `<p>Stop cyber attacks in your academy inbox!</p><ul><li><b>Create Email:</b> Enter a valid ASCII email address (no Turkish characters ç, ğ, ı, İ, ö, ş, ü).</li><li><b>Inspect:</b> Check sender addresses, links, and message urgency.</li><li><b>Decide:</b> Mark suspicious emails as "NOT SAFE" and safe ones as "SAFE".</li></ul>`
            },
            PhishingPuzzle: {
                title: 'Phishing Hunter',
                body: `<p>Collect safe HTTPS fish and dodge phishing traps!</p><ul><li><b>Safe Fish (HTTPS):</b> Touch green HTTPS fish to score points.</li><li><b>Risky Fish (HTTP/Fake):</b> Stay away from fake or insecure links!</li><li><b>Move:</b> Use Arrow keys or W, A, S, D.</li></ul>`
            },
            PrivacyConfigurator: {
                title: 'Privacy Configurator',
                body: `<p>Secure your social profile and posts.</p><ul><li><b>Settings:</b> Pick the safest privacy options in "PRIVACY SETTINGS".</li><li><b>Posts:</b> Reject risky posts in "MY POSTS".</li><li><b>Goal:</b> Complete all items to earn the Privacy Pro badge.</li></ul>`
            },
            CyberBullying: {
                title: 'Coral Reef: Cyberbullying',
                body: `<p>Help friends at Coral Reef and guide Cyber Fish home safely.</p><ul><li><b>Read & Choose:</b> Pick the supportive, evidence-saving, reporting choice among 3 options.</li><li><b>Mini-Game:</b> After each correct answer, collect 3 support pearls and dodge bully ink!</li><li><b>Goal:</b> Complete all 10 stops to reach Safe Home.</li></ul>`
            },
            LicenseTypes: {
                title: 'Treasure Island: License Types',
                body: `<p>Read the license tag on each chest before opening it.</p><ul><li><b>Check Labels:</b> Review ©, CC BY, NC, SA, ND, CC0, MIT, and GPL rules.</li><li><b>Mini-Game:</b> After each right decision, catch 3 permitted treasures and avoid locks!</li><li><b>Goal:</b> Complete all 10 stops to become License Navigator.</li></ul>`
            },
            AIAwareness: {
                title: 'Reflection Bay: AI Awareness',
                body: `<p>Question what looks real at Reflection Bay and verify every claim.</p><ul><li><b>Verify:</b> Check sources independently, protect personal data, and disclose AI use.</li><li><b>Mini-Game:</b> After each right choice, gather 3 true light orbs (✦) and avoid fake reflections (🎭)!</li><li><b>Goal:</b> Finish all 10 stops to reach Safe Home.</li></ul>`
            }
        };
    }
    return null; // Caller uses default TR instructions
}

export function getOnboardingSteps(lang = settingsService.getLang()) {
    if (lang === 'en') {
        return [
            {
                id: 'welcome',
                badge: '🤖 CYBERFISH • ACADEMY GUIDE',
                text: 'Hello, I am <b>CyberFish</b>! I will join you throughout your cybersecurity academy journey.',
                target: null,
                hint: 'Welcome to the Academy! Follow these steps to learn the main controls.'
            },
            {
                id: 'mission',
                badge: '🛡️ CYBER SAFETY SKILLS',
                text: 'By the end of this journey you will have stronger <b>knowledge and digital safety skills</b>.',
                target: null,
                hint: 'Every mission helps you recognize real-world phishing, privacy, and AI traps.'
            },
            {
                id: 'first_game',
                badge: '🎮 FIRST MISSION',
                text: 'Swim toward the glowing underwater baits using Arrow keys / WASD (or Keyboard Launcher) to begin!',
                target: null,
                hint: 'You can replay completed activities anytime to improve your score.'
            },
            {
                id: 'how_to_play',
                badge: '❓ GAME GUIDE',
                text: 'Open <b>"How to Play"</b> anytime for rules, interactive glossary tooltips, and audio reading.',
                target: '#btn-how-to-play',
                hint: 'Click the 👂 button next to any text to hear it read aloud.'
            },
            {
                id: 'volume',
                badge: '🔊 AUDIO & ACCESSIBILITY',
                text: 'Adjust audio here, or open <b>Accessibility</b> for high contrast, larger text, low graphics, and language switch.',
                target: '.volume-control',
                hint: 'Supports keyboard navigation (Tab / Enter / Esc) and screen readers.'
            },
            {
                id: 'profile',
                badge: '⚙️ REPORT CARD & BADGES',
                text: 'Click your student badge to view your <b>Report Card, Badges, "Don\'t Forget" Summary Card, and Avatar</b>.',
                target: '#profile-trigger',
                hint: 'Track your learning outcomes, unlock bright badges, and download your summary poster!'
            },
            {
                id: 'avatar',
                badge: '🎨 CUSTOMIZE YOUR FISH',
                text: 'Change your fish model (Cyber, Puffer, Angler, Clown) and color anytime in your profile!',
                target: '#profile-trigger',
                hint: 'Your animated fish responds immediately across campus and games!'
            }
        ];
    }
    return null;
}

export function getQuizSceneTranslation(sceneKey, lang = settingsService.getLang()) {
    if (lang !== 'en') return null;

    if (sceneKey === 'CyberBullying') {
        return {
            title: 'Coral Reef: Cyberbullying',
            chapterLabel: 'CORAL REEF • STAND TOGETHER',
            intro: 'Cyber Fish wants to support friends facing bullying at Coral Reef and swim home safely. Choose the right actions!',
            questions: [
                {
                    title: 'Starfish left out of the group',
                    situation: 'Everyone leaves laughing emojis on Starfish Deniz\'s messages and starts a group without Deniz. What do you do as a friend?',
                    options: [
                        { text: 'Swim away, it is none of my business.', feedback: 'Staying silent allows bullying to continue.' },
                        { text: 'Reply to the group the same way.', feedback: 'Retaliating escalates the conflict.' },
                        { text: 'Support Deniz, take screenshots as evidence, and tell Wise Turtle.', correct: true }
                    ]
                },
                {
                    title: 'Embarrassing photo on the board',
                    situation: 'A funny photo of Seahorse Ela falling in diving class was posted on the Wave Board without permission and forwarded to you.',
                    options: [
                        { text: 'Forward it to friends too, everyone is laughing.', feedback: 'Forwarding spreads the harm; consent is required.' },
                        { text: 'Do not forward it; tell Ela and ask the teacher to have it removed.', correct: true },
                        { text: 'Just delete it from my own device.', feedback: 'Good start, but the photo remains on the public board.' }
                    ]
                },
                {
                    title: 'Fake octopus account',
                    situation: 'A fake account using Octopus Ada\'s photo and name sends hurtful messages to classmates.',
                    options: [
                        { text: 'Create a fake account back.', feedback: 'That makes you part of the problem.' },
                        { text: 'Ignore it completely.', feedback: 'If unreported, Ada\'s reputation may suffer.' },
                        { text: 'Report the account, save evidence, warn friends, and tell a trusted adult.', correct: true }
                    ]
                },
                {
                    title: 'Insults in Sunken Ship Hunt',
                    situation: 'After losing a round in an online game, Shark Kaan insults you in team chat.',
                    options: [
                        { text: 'Insult back even harder.', feedback: 'Fighting escalates things and risks your account too.' },
                        { text: 'Mute or block Kaan and use the in-game report button.', correct: true },
                        { text: 'Quit the game and tell no one.', feedback: 'Without reporting, the bully can harm others too.' }
                    ]
                },
                {
                    title: 'Message in a bottle threat',
                    situation: 'Angler Kerem writes to Zeynep: "Do my homework or I will show your private messages to the whole reef."',
                    options: [
                        { text: 'Do what Kerem demands.', feedback: 'Giving in to blackmail often leads to more threats.' },
                        { text: 'Delete the message and forget it.', feedback: 'Deleting destroys the evidence you need.' },
                        { text: 'Do not reply, save a screenshot, and tell a trusted adult.', correct: true }
                    ]
                },
                {
                    title: 'Mysterious jellyfish',
                    situation: 'An anonymous Jellyfish sends creepy "I am watching you" messages every night.',
                    options: [
                        { text: 'Guess who it is and accuse someone publicly.', feedback: 'Accusing the wrong person is unfair and risky.' },
                        { text: 'Reply "stop" to every message.', feedback: 'Replying can encourage the harasser.' },
                        { text: 'Block them, save evidence, tighten privacy settings, and talk to family.', correct: true }
                    ]
                },
                {
                    title: 'Wave of gossip',
                    situation: 'Confession Reef posts that Yusuf cheated on a test, with zero evidence.',
                    options: [
                        { text: 'Comment "probably true" and share.', feedback: 'Spreading unverified rumors is bullying.' },
                        { text: 'Do not share; report the page and alert Yusuf.', correct: true },
                        { text: 'Comment "liar" back.', feedback: 'Insults create another cycle of bullying.' }
                    ]
                },
                {
                    title: 'Bystander or upstander?',
                    situation: 'Squid Mert\'s post is getting mocking comments with lots of likes.',
                    options: [
                        { text: 'Like the jokes too.', feedback: 'Liking hurtful comments encourages bullying.' },
                        { text: 'Do nothing at all.', feedback: 'Being a silent bystander does not help Mert.' },
                        { text: 'Do not like it; report comments, support Mert, and inform an adult.', correct: true }
                    ]
                },
                {
                    title: 'Mocking waves on a new look',
                    situation: 'Defne receives mean comments on a photo of her new look.',
                    options: [
                        { text: 'Delete everything and stay silent.', feedback: 'Staying isolated can make things feel worse.' },
                        { text: 'Write angry replies.', feedback: 'Arguments escalate hostility.' },
                        { text: 'Save evidence, filter comments, block bullies, and seek support.', correct: true }
                    ]
                },
                {
                    title: 'Prank or bullying?',
                    situation: 'Pelin knows a friend\'s password and thinks about sending an embarrassing group chat "as a joke."',
                    options: [
                        { text: 'Send it, it is just a prank.', feedback: 'If the target is hurt, it is not a joke.' },
                        { text: 'Do not send it; tell the friend to change their password.', correct: true },
                        { text: 'Send it and say "just kidding" later.', feedback: 'Saying "just kidding" does not undo harm.' }
                    ]
                }
            ]
        };
    }

    if (sceneKey === 'LicenseTypes') {
        return {
            title: 'Treasure Island: License Types',
            chapterLabel: 'TREASURE ISLAND • READ THE TAG',
            intro: 'Each chest on Treasure Island carries a license label. Read it carefully to guide Cyber Fish home!',
            questions: [
                {
                    title: 'Locked chest: © All rights reserved',
                    situation: 'A coral photo says "© All rights reserved". You want to put it in your presentation.',
                    options: [
                        { text: 'Everything online is free, use it.', feedback: 'Being online does not mean free to reuse.' },
                        { text: 'Crop out the watermark and claim it.', feedback: 'Claiming others\' work is plagiarism.' },
                        { text: 'Ask the owner for permission or find an openly licensed image.', correct: true }
                    ]
                },
                {
                    title: 'Lighthouse tag: CC BY',
                    situation: 'An illustration has the "CC BY 4.0" license. What must you do when using it?',
                    options: [
                        { text: 'Use it without mentioning anything.', feedback: 'CC BY requires attribution (credit).' },
                        { text: 'Credit the title, creator, source, and license.', correct: true },
                        { text: 'Write my own name as author.', feedback: 'The work belongs to the original creator.' }
                    ]
                },
                {
                    title: 'Non-commercial tag: CC BY-NC',
                    situation: 'You want to use CC BY-NC music in a video channel that earns ad revenue.',
                    options: [
                        { text: 'Attribution alone is enough.', feedback: 'NC (Non-Commercial) cannot be bypassed by attribution alone.' },
                        { text: 'Choose a license allowing commercial use or request permission.', correct: true },
                        { text: 'Share part of the ad money later.', feedback: 'That does not replace formal license permission.' }
                    ]
                },
                {
                    title: 'Share-Alike tag: CC BY-SA',
                    situation: 'You edited a CC BY-SA text into a new poster. How must you publish it?',
                    options: [
                        { text: 'Mark it © All rights reserved as mine.', feedback: 'That violates the Share-Alike (SA) requirement.' },
                        { text: 'Give credit and publish the remix under CC BY-SA.', correct: true },
                        { text: 'No credit needed since I edited it.', feedback: 'Attribution (BY) still applies.' }
                    ]
                },
                {
                    title: 'No-Derivatives tag: CC BY-ND',
                    situation: 'You want to edit and recolor a CC BY-ND comic before sharing.',
                    options: [
                        { text: 'Giving credit is enough.', feedback: 'ND does not permit modified versions.' },
                        { text: 'Share unchanged with credit, or ask permission before modifying.', correct: true },
                        { text: 'I changed very little, it is fine.', feedback: 'Even small edits require permission under ND.' }
                    ]
                },
                {
                    title: 'Open chest: CC0',
                    situation: 'A photo is licensed under "CC0". How can you use it?',
                    options: [
                        { text: 'Freely without mandatory permission or credit (though citing source is still good practice).', correct: true },
                        { text: 'I must pay a fee for CC0.', feedback: 'CC0 waives copyright fees.' },
                        { text: 'Sharing without the owner\'s name is illegal.', feedback: 'Attribution is optional under CC0.' }
                    ]
                },
                {
                    title: 'Compass guide: MIT',
                    situation: 'You want to add MIT-licensed helper code to your underwater game.',
                    options: [
                        { text: 'Do nothing because it is free.', feedback: 'You must keep the copyright and MIT license notice.' },
                        { text: 'Include the original MIT license text and copyright notice.', correct: true },
                        { text: 'Say I wrote it myself.', feedback: 'Misrepresenting authorship is plagiarism.' }
                    ]
                },
                {
                    title: 'Shared map: GPL',
                    situation: 'You built a game with GPL-licensed code and want to hide the source code when distributing.',
                    options: [
                        { text: 'Close the source and sell it.', feedback: 'GPL requires distributed derivatives to preserve source freedom.' },
                        { text: 'Share under GPL with open source code, or choose a differently licensed base.', correct: true },
                        { text: 'Only a tiny piece was GPL, so ignore it.', feedback: 'Size does not cancel GPL obligations.' }
                    ]
                },
                {
                    title: 'Timed seal: trial software',
                    situation: 'Your video app\'s 30-day trial ended and a friend sent a "crack" link.',
                    options: [
                        { text: 'Download the crack, everyone does it.', feedback: 'Cracked software brings legal risks and malware.' },
                        { text: 'Turn back the system clock.', feedback: 'Circumventing trial limits also breaks license terms.' },
                        { text: 'Look for free/open-source alternatives or a student license.', correct: true }
                    ]
                },
                {
                    title: 'Captain license: single user',
                    situation: 'Your design app has a single-user license, and friends ask for your login.',
                    options: [
                        { text: 'Share the account with everyone.', feedback: 'Single-user licenses usually forbid sharing.' },
                        { text: 'Read how many users/devices are allowed and ask your teacher.', correct: true },
                        { text: 'Accept terms without reading.', feedback: 'You are bound by the terms you accept.' }
                    ]
                }
            ]
        };
    }

    if (sceneKey === 'AIAwareness') {
        return {
            title: 'Reflection Bay: AI Awareness',
            chapterLabel: 'REFLECTION BAY • QUESTION IT',
            intro: 'At Reflection Bay things are not always what they seem. Question AI outputs, verify sources, and swim safely home!',
            questions: [
                {
                    title: 'Giant whale in the schoolyard',
                    situation: 'A viral photo claims "Blue Whale swims into the schoolyard!" Lighting and fins look slightly odd.',
                    options: [
                        { text: 'Check the source, look for trusted news coverage, and reverse-image search where it started.', correct: true },
                        { text: 'Share immediately, it looks amazing.', feedback: 'Sharing without checking spreads misinformation.' },
                        { text: 'It looks realistic so it must be true.', feedback: 'AI images can look ultra-realistic yet still be fake.' }
                    ]
                },
                {
                    title: 'Friend\'s face in a fake video',
                    situation: 'Crab Pincer used AI to put Seahorse Ela\'s face onto a silly dance video and sent it around.',
                    options: [
                        { text: 'Forward it, so funny!', feedback: 'Using someone\'s face without consent causes real harm.' },
                        { text: 'Do not forward; tell Ela, report the video, and inform a trusted adult.', correct: true },
                        { text: 'Make similar videos of friends too.', feedback: 'That turns into cyberbullying.' }
                    ]
                },
                {
                    title: 'Urgent voice message sounding like Mom',
                    situation: 'A voice message sounds just like your mom: "My phone broke, urgent, send me this verification code right now!"',
                    options: [
                        { text: 'Send the code right away.', feedback: 'Voices can be cloned by AI; urgency is a classic scam signal.' },
                        { text: 'Reply to the same unknown number.', feedback: 'That channel itself may belong to the scammer.' },
                        { text: 'Do not send the code; call your mom on her known number or check in person.', correct: true }
                    ]
                },
                {
                    title: 'Chatbot\'s invented citation',
                    situation: 'An AI chatbot cited "Ocean Atlas, 2019" for your homework, but you cannot find the book anywhere.',
                    options: [
                        { text: 'Copy the citation as-is.', feedback: 'AI tools can hallucinate nonexistent references.' },
                        { text: 'Check whether the source exists and verify facts in trusted references.', correct: true },
                        { text: 'Delete the citation and keep the claim.', feedback: 'Unverified claims can still be wrong.' }
                    ]
                },
                {
                    title: 'Homework and AI disclosure',
                    situation: 'You used a chatbot to help brainstorm for an assignment. What should you do?',
                    options: [
                        { text: 'Claim "I wrote every word myself."', feedback: 'That is dishonest misrepresentation.' },
                        { text: 'Say nothing, nobody will notice.', feedback: 'Honesty matters even when hidden.' },
                        { text: 'Disclose which AI tool you used and how, verify facts, and write in your own words.', correct: true }
                    ]
                },
                {
                    title: 'Too-perfect new friend',
                    situation: 'A new dolphin "friend" with an overly polished AI-looking avatar asks for your school, address, and photo.',
                    options: [
                        { text: 'Share everything to make friends.', feedback: 'A stranger online may not be who they claim.' },
                        { text: 'Ask them to send a photo first.', feedback: 'Trading photos does not make it safe.' },
                        { text: 'Share no personal info, tell your family, block, and report.', correct: true }
                    ]
                },
                {
                    title: 'Sharing secrets with a chatbot',
                    situation: 'You are about to paste your full name, school, home address, and grades into an AI chatbot.',
                    options: [
                        { text: 'Go ahead, it is just a machine.', feedback: 'Prompts may be logged, reviewed, or stored.' },
                        { text: 'Keep private data out; use an anonymous or general example instead.', correct: true },
                        { text: 'Type only my phone number.', feedback: 'A phone number is also personal data.' }
                    ]
                },
                {
                    title: 'Official-looking fake notice',
                    situation: 'A slick poster says "School closed tomorrow", but no official source is listed.',
                    options: [
                        { text: 'Share it with everyone.', feedback: 'Unverified rumors confuse everyone.' },
                        { text: 'It looks professional so it is real.', feedback: 'Good graphic design does not prove truth.' },
                        { text: 'Check official school/ministry announcements before believing or sharing.', correct: true }
                    ]
                },
                {
                    title: 'Sharing your AI artwork',
                    situation: 'You generated a coral reef illustration with AI and want to share it.',
                    options: [
                        { text: 'Say "I painted this by hand."', feedback: 'Misleading your audience breaks trust.' },
                        { text: 'Skip labels to get more likes.', feedback: 'Transparency matters more than likes.' },
                        { text: 'Label it "Generated with AI" and name the tool used.', correct: true }
                    ]
                },
                {
                    title: 'Biased AI output',
                    situation: 'Asking an AI to draw "a diver" only produces men, while "a nurse" only produces women.',
                    options: [
                        { text: 'AI knows best, accept it.', feedback: 'AI can amplify stereotypes from training data.' },
                        { text: 'Question the bias, compare multiple sources, and adjust or reject the output.', correct: true },
                        { text: 'Never use technology again.', feedback: 'Critical, responsible use is better than avoiding literacy.' }
                    ]
                }
            ]
        };
    }

    return null;
}
