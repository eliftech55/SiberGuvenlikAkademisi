export const ACADEMY_GAMES = [
    {
        id: 'email',
        scene: 'EmailSimulator',
        name: 'Güvenli E-posta Simülatörü',
        badgeId: 'email_expert',
        badgeName: 'E-posta Uzmanı',
        badgeIcon: '📧',
        maxScore: 1000,
        learningOutcome: 'Geçerli e-posta adresi kurallarını (Türkçe karaktersiz format) uygular; gelen kutusundaki sahte gönderenleri ve oltalama e-postalarını ayırt eder.',
        badgeSkill: 'E-posta güvenliği ve sahte/oltalama mesajlarını tespit etme becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'privacy',
        scene: 'PrivacyConfigurator',
        name: 'Gizlilik Yapılandırıcı',
        badgeId: 'privacy_pro',
        badgeName: 'Gizlilik Ustası',
        badgeIcon: '🔐',
        maxScore: 4000,
        learningOutcome: 'Sosyal medya gizlilik ayarlarını güvenli şekilde yapılandırır; konum, kimlik ve parola gibi kişisel verileri koruyan paylaşım kararları verir.',
        badgeSkill: 'Dijital gizlilik ayarlarını yönetme ve kişisel verileri koruma becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'url',
        scene: 'URLSurf',
        name: 'URL Sörf Oyunu',
        badgeId: 'url_inspector',
        badgeName: 'URL Müfettişi',
        badgeIcon: '🌐',
        maxScore: 555,
        learningOutcome: 'URL adres yapısını inceler; https:// kullanan güvenilir siteler ile sahte uzantılı ve kandırmaya dönük zararlı bağlantıları ayırt eder.',
        badgeSkill: 'Web adreslerini (URL) analiz edip sahte ve zararlı bağlantıları ayırt etme becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'phishing',
        scene: 'PhishingPuzzle',
        name: 'Oltalama Avcısı',
        badgeId: 'phishing_hunter',
        badgeName: 'Oltalama Avcısı',
        badgeIcon: '🎣',
        maxScore: 1000,
        learningOutcome: 'Güvenli (HTTPS) bağlantılar ile güvensiz (HTTP) veya oltalama tuzağı içeren bağlantıları hızlı ve doğru biçimde ayırt eder.',
        badgeSkill: 'Oltalama (phishing) tuzaklarını fark edip güvenli bağlantıları seçme becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'password',
        scene: 'TreasurePassword',
        name: 'Hazine Şifresi',
        badgeId: 'password_warden',
        badgeName: 'Şifre Muhafızı',
        badgeIcon: '🗝️',
        maxScore: 500,
        learningOutcome: 'En az 8 karakterli; büyük harf, küçük harf, rakam ve özel karakter içeren, ardışık veya tekrar eden desenlerden uzak güçlü parolalar oluşturur.',
        badgeSkill: 'Tahmin edilmesi zor, güçlü ve benzersiz parolalar oluşturma becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'social',
        scene: 'SocialEng',
        name: 'Sosyal Mühendislik',
        badgeId: 'social_engineer',
        badgeName: 'Sosyal Dedektif',
        badgeIcon: '🕵️',
        maxScore: 1000,
        learningOutcome: 'Aciliyet baskısı, sahte ödül vaadi, kimlik taklidi ve şifre isteme gibi sosyal mühendislik manipülasyonlarını fark eder.',
        badgeSkill: 'Sosyal mühendislik ve dijital manipülasyon girişimlerini tespit etme becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'malware',
        scene: 'MalwareFirewall',
        name: 'Zararlı Yazılım Temizliği',
        badgeId: 'firewall_guardian',
        badgeName: 'Güvenlik Duvarı Koruyucusu',
        badgeIcon: '🛡️',
        maxScore: 1500,
        learningOutcome: '.exe, .bat, .scr, .zip gibi riskli dosya uzantılarını güvenli dosyalardan ayırarak sistemi zararlı yazılımlardan korur.',
        badgeSkill: 'Zararlı dosya uzantılarını tanıyıp sistemi kötü amaçlı yazılımlardan koruma becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'cyber-bullying',
        scene: 'CyberBullying',
        name: 'Mercan Resifi: Siber Zorbalık',
        badgeId: 'cyber_bullying_guardian',
        badgeName: 'Mercan Resifi Koruyucusu',
        badgeIcon: '🪸',
        maxScore: 1000,
        learningOutcome: 'Siber zorbalığı tanır; destek olur, kanıt toplar, engeller ve güvendiği yetişkinlerden yardım ister.',
        badgeSkill: 'Siber zorbalık karşısında güvenli ve destekleyici adımlar atma becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'licenses',
        scene: 'LicenseTypes',
        name: 'Hazine Adası: Lisans Türleri',
        badgeId: 'license_navigator',
        badgeName: 'Lisans Kaptanı',
        badgeIcon: '🧭',
        maxScore: 1000,
        learningOutcome: 'CC, MIT, GPL ve ticari lisansların temel koşullarını okuyup uygun kullanım kararı verir.',
        badgeSkill: 'Dijital eser ve kod lisanslarını okuyup izin, atıf ve paylaşım koşullarını uygulama becerisini kazandığın için bu rozeti aldın.'
    },
    {
        id: 'ai-awareness',
        scene: 'AIAwareness',
        name: 'Yansıma Körfezi: Yapay Zekâ Farkındalığı',
        badgeId: 'ai_awareness_guardian',
        badgeName: 'Yapay Zekâ Kaptanı',
        badgeIcon: '🔮',
        maxScore: 1000,
        learningOutcome: 'Yapay zekâ ile üretilen içerikleri sorgular; kaynakları doğrular, kişisel verileri korur ve şeffaf kullanım ilkelerini uygular.',
        badgeSkill: 'Yapay zekâ içeriklerini sorgulama, doğrulama ve güvenli kullanma becerisini kazandığın için bu rozeti aldın.'
    }
];

export function computeActivitySuccess(profile, game) {
    const isCompleted = Boolean(
        profile?.completedGames?.includes(game.scene) ||
        profile?.badges?.includes(game.badgeId)
    );
    const totalCollected = profile?.gameScores?.[game.scene];
    const bestRun = profile?.bestGameScores?.[game.scene];
    const playCount = profile?.playCounts?.[game.scene] || (isCompleted ? 1 : 0);

    let referenceScore = null;
    if (typeof bestRun === 'number') {
        referenceScore = bestRun;
    } else if (typeof totalCollected === 'number') {
        referenceScore = Math.min(game.maxScore, totalCollected);
    }

    const successPercent = referenceScore !== null
        ? Math.max(0, Math.min(100, Math.round((referenceScore / game.maxScore) * 100)))
        : (isCompleted ? null : 0);

    return {
        isCompleted,
        totalCollected: typeof totalCollected === 'number' ? totalCollected : null,
        bestRun: referenceScore,
        playCount,
        successPercent
    };
}
