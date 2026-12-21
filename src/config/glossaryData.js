export const GLOSSARY_TERMS = [
    {
        id: 'phishing',
        categoryTr: 'Tehditler',
        categoryEn: 'Threats',
        termTr: 'Oltalama (Phishing)',
        termEn: 'Phishing',
        aliases: ['oltalama', 'phishing'],
        defTr: 'İnsanları kandırarak parola, kredi kartı veya kişisel bilgilerini ele geçirmek için gönderilen sahte e-posta, mesaj ya da web sayfalarıdır.',
        defEn: 'Fake emails, messages, or websites designed to trick people into revealing passwords, credit cards, or personal data.',
        exampleTr: 'Örnek: "Hesabınız 24 saat içinde kapatılacak, hemen linke tıklayın!" diyen sahte mesaj.',
        exampleEn: 'Example: A fake message claiming "Your account will be closed in 24 hours, click here now!"'
    },
    {
        id: 'url',
        categoryTr: 'Web Güvenliği',
        categoryEn: 'Web Safety',
        termTr: 'URL (Web Adresi)',
        termEn: 'URL (Web Address)',
        aliases: ['url'],
        defTr: 'İnternetteki bir web sitesinin veya dosyanın tam adresidir. Alan adı ve uzantıya (.gov.tr, .edu.tr, .xyz) bakarak güvenilirliğini kontrol edebiliriz.',
        defEn: 'The full address of a website or file on the internet. Checking the domain name and extension (.gov.tr, .edu.tr, .xyz) helps verify safety.',
        exampleTr: 'Örnek: https://meb.gov.tr güvenilir resmî adresken banka-onlayn.ru şüpheli bir adrestir.',
        exampleEn: 'Example: https://meb.gov.tr is official, whereas banka-onlayn.ru looks suspicious.'
    },
    {
        id: 'https',
        categoryTr: 'Web Güvenliği',
        categoryEn: 'Web Safety',
        termTr: 'HTTPS',
        termEn: 'HTTPS',
        aliases: ['https', 'http'],
        defTr: 'Tarayıcı ile web sitesi arasındaki verilerin şifrelenerek güvenli biçimde taşındığını gösteren iletişim protokolüdür.',
        defEn: 'A secure web protocol that encrypts data exchanged between your browser and a website.',
        exampleTr: 'İpucu: https:// ile başlamak tek başına yetmez; alan adının da doğru olduğundan emin olmalısın.',
        exampleEn: 'Tip: Starting with https:// helps, but you should also verify the exact domain name.'
    },
    {
        id: 'social_engineering',
        categoryTr: 'Tehditler',
        categoryEn: 'Threats',
        termTr: 'Sosyal Mühendislik',
        termEn: 'Social Engineering',
        aliases: ['sosyal mühendislik', 'social engineering', 'manipülasyon'],
        defTr: 'Bilgisayar sistemlerini değil, doğrudan insanların güvenini, merakını veya aceleciliğini kullanarak bilgi ya da şifre alma yöntemidir.',
        defEn: 'Tricking people by exploiting trust, urgency, fear, or curiosity to steal secrets or access.',
        exampleTr: 'Örnek: Tanımadığın birinin kendini müdür veya arkadaşın gibi tanıtıp şifreni istemesi.',
        exampleEn: 'Example: Someone pretending to be your friend or principal to ask for your password.'
    },
    {
        id: 'strong_password',
        categoryTr: 'Hesap Güvenliği',
        categoryEn: 'Account Security',
        termTr: 'Güçlü Parola (Şifre)',
        termEn: 'Strong Password',
        aliases: ['güçlü şifre', 'güçlü parola', 'parola', 'şifre'],
        defTr: 'En az 8 karakterli; büyük harf, küçük harf, rakam ve özel sembol içeren, doğum yılı veya 123 gibi tahmin edilebilir diziler barındırmayan gizli anahtardır.',
        defEn: 'A secret key of 8+ characters mixing uppercase, lowercase, numbers, and symbols without predictable patterns or birth years.',
        exampleTr: 'Örnek: MaviBalik!94# her hesap için farklı olmalıdır.',
        exampleEn: 'Example: BlueFish!94# should be unique for each account.'
    },
    {
        id: 'malware',
        categoryTr: 'Tehditler',
        categoryEn: 'Threats',
        termTr: 'Zararlı Yazılım (Malware)',
        termEn: 'Malware',
        aliases: ['zararlı yazılım', 'zararlı dosya', 'virüs', 'malware'],
        defTr: 'Cihaza izinsiz sızıp dosyalara zarar veren, bilgileri çalan veya sistemi kilitleyen kötü amaçlı yazılımların genel adıdır.',
        defEn: 'Malicious software (viruses, trojans, spyware) that damages devices or steals data without permission.',
        exampleTr: 'Dikkat: Bilinmeyen kaynaklardan gelen .exe, .bat, .scr veya şüpheli .zip dosyalarını açma.',
        exampleEn: 'Watch out: Do not run unknown .exe, .bat, .scr, or suspicious .zip files.'
    },
    {
        id: 'firewall',
        categoryTr: 'Savunma',
        categoryEn: 'Defense',
        termTr: 'Güvenlik Duvarı (Firewall)',
        termEn: 'Firewall',
        aliases: ['güvenlik duvarı', 'firewall'],
        defTr: 'Ağ trafiğini denetleyerek zararlı veya izinsiz bağlantıları engelleyen koruyucu dijital kalkandır.',
        defEn: 'A protective barrier that monitors network traffic and blocks unauthorized or harmful connections.',
        exampleTr: 'Bilgisayarının ve okul ağının giriş kapısındaki güvenlik görevlisi gibi çalışır.',
        exampleEn: 'It works like a security guard checking who enters and exits your network.'
    },
    {
        id: 'privacy',
        categoryTr: 'Mahremiyet',
        categoryEn: 'Privacy',
        termTr: 'Kişisel Veri ve Mahremiyet',
        termEn: 'Personal Data & Privacy',
        aliases: ['kişisel veri', 'gizlilik', 'mahremiyet', 'kişisel bilgi'],
        defTr: 'Ad, soyad, adres, telefon, okul adı, konum ve fotoğraf gibi seni doğrudan tanıtan bilgilerin korunmasıdır.',
        defEn: 'Protecting details that identify you such as your full name, address, phone number, school, location, and photos.',
        exampleTr: 'Sosyal medya ve sohbet botlarında kişisel bilgilerini herkese açık paylaşma.',
        exampleEn: 'Never share personal details publicly on social media or with AI chatbots.'
    },
    {
        id: 'cyberbullying',
        categoryTr: 'Dijital Vatandaşlık',
        categoryEn: 'Digital Citizenship',
        termTr: 'Siber Zorbalık',
        termEn: 'Cyberbullying',
        aliases: ['siber zorbalık', 'zorbalık', 'cyberbullying'],
        defTr: 'Dijital araçlar kullanılarak bir kişiyi kasıtlı şekilde üzme, dışlama, alay etme, tehdit etme veya izinsiz görüntüsünü yayma davranışıdır.',
        defEn: 'Intentionally hurting, excluding, mocking, threatening, or sharing someone\'s private images online.',
        exampleTr: 'Çözüm: Karşılık verme, ekran görüntüsüyle kanıt al, engelle ve güvendiğin bir yetişkine bildir.',
        exampleEn: 'Action: Do not retaliate, save evidence screenshots, block, and tell a trusted adult.'
    },
    {
        id: 'copyright',
        categoryTr: 'Etik ve Lisans',
        categoryEn: 'Ethics & Licensing',
        termTr: 'Telif Hakkı (©) ve İntihal',
        termEn: 'Copyright (©) & Plagiarism',
        aliases: ['telif hakkı', 'telif', 'intihal', 'copyright'],
        defTr: 'Bir eserin sahibine ait yasal kullanım hakkıdır. Başkasının eserini izin almadan kendi çalışmanmış gibi göstermek intihaldir.',
        defEn: 'Legal protection giving creators control over their work. Claiming someone else\'s work as yours is plagiarism.',
        exampleTr: '© Tüm hakları saklıdır yazan içerikler için sahibinden izin alınmalıdır.',
        exampleEn: 'Content marked © All rights reserved requires permission from the creator.'
    },
    {
        id: 'creative_commons',
        categoryTr: 'Etik ve Lisans',
        categoryEn: 'Ethics & Licensing',
        termTr: 'Creative Commons (CC) & Açık Lisanslar',
        termEn: 'Creative Commons (CC) & Open Licenses',
        aliases: ['creative commons', 'cc by', 'cc0', 'mit', 'gpl', 'lisans'],
        defTr: 'Eser ve kod sahiplerinin eserlerinin nasıl paylaşılabileceğini belirten standart lisanslardır: BY (atıf), NC (ticari yasak), SA (aynı lisansla paylaş), ND (değişiklik yok), CC0 (kamuya açık).',
        defEn: 'Standard licenses showing how work/code may be reused: BY (credit), NC (non-commercial), SA (share-alike), ND (no derivatives), CC0 (public domain), MIT/GPL (open-source code).',
        exampleTr: 'MIT lisanslı kodda lisans metni korunur; CC BY görselde kaynak ve yazar belirtilir.',
        exampleEn: 'Keep the license notice for MIT code and give credit for CC BY images.'
    },
    {
        id: 'ai_deepfake',
        categoryTr: 'Yapay Zekâ',
        categoryEn: 'Artificial Intelligence',
        termTr: 'Yapay Zekâ ve Deepfake',
        termEn: 'AI & Deepfake',
        aliases: ['yapay zekâ', 'yapay zeka', 'deepfake', 'önyargı', 'ses klonlama'],
        defTr: 'Yapay zekâ araçları metin, ses ve görüntü üretebilir; ancak uydurma kaynak verebilir veya bir kişinin yüzünü/sesini taklit eden (deepfake) sahte içerikler oluşturabilir.',
        defEn: 'AI tools generate text, audio, and images, but can invent fake sources or mimic someone\'s face/voice (deepfake).',
        exampleTr: 'AI çıktısını mutlaka güvenilir başka kaynaklarla doğrula ve AI kullandığını şeffafça belirt.',
        exampleEn: 'Always verify AI outputs against trusted sources and disclose when AI was used.'
    },
    {
        id: 'two_fa',
        categoryTr: 'Hesap Güvenliği',
        categoryEn: 'Account Security',
        termTr: 'İki Adımlı Doğrulama (2FA)',
        termEn: 'Two-Factor Authentication (2FA)',
        aliases: ['iki adımlı doğrulama', 'doğrulama kodu', '2fa'],
        defTr: 'Hesaba girerken parolaya ek olarak telefona veya doğrulama uygulamasına gelen tek kullanımlık kodu isteme güvenlik önlemidir.',
        defEn: 'An extra layer of security requiring both your password and a one-time code to log in.',
        exampleTr: 'Tek kullanımlık doğrulama kodlarını hiç kimseyle paylaşma!',
        exampleEn: 'Never share your one-time verification codes with anyone!'
    }
];

export function findGlossaryTerm(idOrText) {
    if (!idOrText) return null;
    const low = String(idOrText).toLowerCase().trim();
    return GLOSSARY_TERMS.find((item) =>
        item.id === low ||
        item.termTr.toLowerCase() === low ||
        item.termEn.toLowerCase() === low ||
        item.aliases.some((alias) => alias.toLowerCase() === low)
    ) || null;
}

/**
 * Safely wraps first occurrence of glossary keywords inside plain text nodes of HTML
 * (skips tags, code, and already-wrapped glossary terms) so users get interactive tooltips.
 */
export function annotateGlossaryHTML(htmlString) {
    if (!htmlString || typeof htmlString !== 'string') return htmlString || '';

    const usedIds = new Set();
    const aliasPairs = [];
    GLOSSARY_TERMS.forEach((entry) => {
        entry.aliases.forEach((alias) => {
            aliasPairs.push({ alias, id: entry.id });
        });
    });
    // Match longest aliases first so "sosyal mühendislik" wins before smaller words
    aliasPairs.sort((a, b) => b.alias.length - a.alias.length);

    // Split by HTML tags so we never replace inside attributes or tags
    const parts = htmlString.split(/(<[^>]+>)/g);
    let insideCode = false;

    return parts.map((part) => {
        if (part.startsWith('<')) {
            if (/^<code\b/i.test(part)) insideCode = true;
            else if (/^<\/code>/i.test(part)) insideCode = false;
            return part;
        }
        if (insideCode || !part.trim()) return part;

        let out = part;
        for (const { alias, id } of aliasPairs) {
            if (usedIds.has(id)) continue;
            const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`(?<![\\p{L}\\p{N}])(${escaped})(?![\\p{L}\\p{N}])`, 'iu');
            if (regex.test(out)) {
                usedIds.add(id);
                out = out.replace(regex, `<button type="button" class="glossary-term" data-term-id="${id}">$1</button>`);
            }
        }
        return out;
    }).join('');
}
