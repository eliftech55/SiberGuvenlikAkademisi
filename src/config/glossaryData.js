export const GLOSSARY_CATEGORIES = [
    { key: 'all', labelTr: 'Tümü', labelEn: 'All' },
    { key: 'web', labelTr: 'Web & E-posta', labelEn: 'Web & Email' },
    { key: 'privacy', labelTr: 'Şifre & Gizlilik', labelEn: 'Passwords & Privacy' },
    { key: 'safety', labelTr: 'Güvenlik & Zorbalık', labelEn: 'Safety & Bullying' },
    { key: 'license', labelTr: 'Telif & Lisans', labelEn: 'Copyright & Licenses' },
    { key: 'ai', labelTr: 'Yapay Zekâ', labelEn: 'AI & Media' }
];

export const GLOSSARY_TERMS = [
    {
        id: 'phishing',
        icon: '🎣',
        catKey: 'web',
        categoryTr: 'Web & E-posta',
        categoryEn: 'Web & Email',
        termTr: 'Oltalama (Phishing)',
        termEn: 'Phishing',
        aliases: ['oltalama', 'phishing'],
        simpleTr: 'Balıkçının yem atıp balığı yakalaması gibi, kötü niyetli kişilerin sahte mesajla seni kandırmaya çalışmasıdır.',
        simpleEn: 'Just like a fisherman using bait, tricksters send fake messages to catch your secrets.',
        defTr: 'İnsanları kandırarak parola, kredi kartı, doğrulama kodu veya kişisel bilgilerini ele geçirmek için gönderilen sahte e-posta, SMS ya da web sayfalarıdır.',
        defEn: 'Fake emails, texts, or web pages designed to trick people into revealing passwords, verification codes, or personal data.',
        exampleTr: '"Tebrikler, bedava tablet kazandınız! Hemen şifrenizle giriş yapın" veya "Hesabınız 24 saat içinde kapanacak" diyen sahte mesajlar.',
        exampleEn: 'Messages claiming "You won a free tablet! Log in now" or "Your account closes in 24 hours!"',
        tipTr: 'Acele ettiren veya ödül vadeden mesajdaki linke tıklama; gönderen adresini kontrol et ve öğretmenine/ailene sor.',
        tipEn: 'Never rush to click prize or urgent links; inspect the sender address and ask an adult.'
    },
    {
        id: 'url',
        icon: '🌐',
        catKey: 'web',
        categoryTr: 'Web & E-posta',
        categoryEn: 'Web & Email',
        termTr: 'URL (Web Adresi)',
        termEn: 'URL (Web Address)',
        aliases: ['url'],
        simpleTr: 'Bir web sitesinin internetteki ev adresi gibidir; her sitenin kendine özel bir adresi vardır.',
        simpleEn: 'It works like a home street address for a website on the internet.',
        defTr: 'İnternetteki bir web sitesinin veya dosyanın tam adresidir. Alan adı (.gov.tr, .edu.tr, .com) ve harf yazımı incelenerek sitenin gerçek mi sahte mi olduğu anlaşılır.',
        defEn: 'The full address of a website or file online. Checking the domain ending (.gov.tr, .edu.tr, .com) and exact spelling reveals whether a site is real.',
        exampleTr: 'https://meb.gov.tr resmî bir eğitim adresiyken http://meb-bedava-oyun.xyz kandırmaya çalışan şüpheli bir adrestir.',
        exampleEn: 'https://meb.gov.tr is official, whereas http://free-school-prize.xyz is suspicious.',
        tipTr: 'Adres çubuğundaki alan adını harf harf oku (örneğin "o" yerine "0" yazılmış sahte sitelere dikkat et).',
        tipEn: 'Read domain spellings letter by letter to spot lookalikes such as "0" replacing "o".'
    },
    {
        id: 'https',
        icon: '🔒',
        catKey: 'web',
        categoryTr: 'Web & E-posta',
        categoryEn: 'Web & Email',
        termTr: 'HTTPS (Güvenli Bağlantı)',
        termEn: 'HTTPS (Secure Connection)',
        aliases: ['https', 'http'],
        simpleTr: 'Gönderdiğin bilgileri kilitli bir kutuya koyarak yolda başkalarının okumasını engelleyen güvenli yoldur.',
        simpleEn: 'A locked tunnel that keeps what you send private from strangers along the way.',
        defTr: 'Tarayıcı ile web sitesi arasındaki verilerin şifrelenerek taşındığını gösteren iletişim kuralıdır. HTTP adreslerinde veriler şifresiz gider.',
        defEn: 'A protocol that encrypts data sent between your browser and a website, unlike plain HTTP.',
        exampleTr: 'https://e-okul.meb.gov.tr adresindeki kilit ve "https" eki bağlantının şifreli olduğunu gösterir.',
        exampleEn: 'The lock icon and "https://" on trusted school portals show traffic is encrypted.',
        tipTr: 'Parola veya ödev yüklerken https:// ile başlamasına bak, ama sahte sitelerin de HTTPS alabildiğini unutma — alan adını mutlaka kontrol et.',
        tipEn: 'Check for https://, and remember to verify the domain name too since fake sites can also have HTTPS.'
    },
    {
        id: 'email_rules',
        icon: '✉️',
        catKey: 'web',
        categoryTr: 'Web & E-posta',
        categoryEn: 'Web & Email',
        termTr: 'E-posta Adresi Kuralları',
        termEn: 'Email Address Rules',
        aliases: ['e-posta', 'eposta', 'türkçe karakter'],
        simpleTr: 'Dünyadaki tüm bilgisayarların okuyabilmesi için e-posta adreslerinde sadece İngilizce harfler kullanılır.',
        simpleEn: 'Email addresses use standard English letters so computers everywhere can read them.',
        defTr: 'Standart e-posta adresleri @ işaretinden önceki kullanıcı adı ve alan adından oluşur; boşluk veya Türkçe karakterler (ç, ğ, ı, İ, ö, ş, ü) kullanılmaz.',
        defEn: 'Valid email addresses have a local name, @ symbol, and domain using ASCII characters without spaces or special Turkish letters.',
        exampleTr: 'ayse.yilmaz@okul.edu.tr geçerli bir adresken, ayşe@okul.tr hatalı kabul edilir.',
        exampleEn: 'ayse.yilmaz@school.edu is valid, while spaces or non-ASCII characters cause errors.',
        tipTr: 'Gerçek adını değil takma adını/kod adını içeren bir okul e-postası kullan ve gelen postanın gönderen adresini kontrol et.',
        tipEn: 'Inspect the part right after "@" to see who actually sent the email.'
    },
    {
        id: 'short_link',
        icon: '🔗',
        catKey: 'web',
        categoryTr: 'Web & E-posta',
        categoryEn: 'Web & Email',
        termTr: 'Kısaltılmış Link ve Şüpheli Uzantı',
        termEn: 'Shortened Link & Risky Extension',
        aliases: ['bit.ly', 'tinyurl', '.exe', '.xyz'],
        simpleTr: 'Nereye gittiğini saklayan kısa linklere veya yabancı dosya sonlarına kapıyı açmadan önce dikkat etmek gerekir.',
        simpleEn: 'Shortened links hide the real destination, just like wrapped mystery boxes.',
        defTr: 'bit.ly gibi kısaltılmış linkler gerçek web adresini gizler. .exe, .bat, .scr veya kaynağı belirsiz .zip dosyaları ise bilgisayara zararlı yazılım kurabilir.',
        defEn: 'Short URLs mask the final address, while .exe, .bat, .scr, or unknown .zip downloads can install malware on your device.',
        exampleTr: '"Hediye için bit.ly/surpriz tıkla" veya "oyun_indir.exe" dosyası büyük risk taşır.',
        exampleEn: 'Clicking "bit.ly/free-gift" or running "game_free.exe" from a stranger is unsafe.',
        tipTr: 'Tanımadığın kişilerin kısaltılmış linklerini açma ve bilmediğin program dosyalarını indirme.',
        tipEn: 'Do not click mystery shortened URLs or run unknown executable files.'
    },
    {
        id: 'public_wifi',
        icon: '📶',
        catKey: 'web',
        categoryTr: 'Web & E-posta',
        categoryEn: 'Web & Email',
        termTr: 'Herkese Açık Wi-Fi (Genel Ağ)',
        termEn: 'Public Wi-Fi',
        aliases: ['wi-fi', 'wifi', 'genel ağ'],
        simpleTr: 'Parkta veya kafede herkesin bağlandığı ortak internet, kalabalık bir odada yüksek sesle konuşmaya benzer.',
        simpleEn: 'Using open public Wi-Fi is like talking out loud in a crowded room where others might overhear.',
        defTr: 'Kafe, AVM, havaalanı gibi yerlerdeki şifresiz ortak ağlarda kötü niyetli kişiler aynı ağdaki trafiği izleyebilir veya sahte ağ adı kurabilir.',
        defEn: 'Open Wi-Fi networks in cafes or malls can expose unencrypted traffic or fake hotspot traps.',
        exampleTr: 'Şifresiz "Bedava_Hizli_Wifi" ağına bağlanıp okul hesabına şifre girmek güvenli değildir.',
        exampleEn: 'Logging into private accounts over an unknown "Free_Airport_WiFi" hotspot is risky.',
        tipTr: 'Ortak ağlarda hesap şifrelerini girme; yalnızca ailenin/okulunun bildiği güvenli ağları kullan.',
        tipEn: 'Avoid entering passwords on public Wi-Fi; wait for a trusted home or school network.'
    },
    {
        id: 'strong_password',
        icon: '🔑',
        catKey: 'privacy',
        categoryTr: 'Şifre & Gizlilik',
        categoryEn: 'Passwords & Privacy',
        termTr: 'Güçlü Parola (Şifre)',
        termEn: 'Strong Password',
        aliases: ['güçlü şifre', 'güçlü parola', 'parola', 'şifre'],
        simpleTr: 'Tahmin edilmesi çok zor, evinin anahtarı gibi sadece senin bildiğin gizli sözcüktür.',
        simpleEn: 'A super-secret house key made of mixed letters, numbers, and symbols that nobody can guess.',
        defTr: 'En az 8-12 karakterden oluşan; büyük harf, küçük harf, rakam ve özel simge içeren, "123456", "abc" veya doğum yılı gibi kolay diziler barındırmayan paroladır.',
        defEn: 'A password of 8–12+ characters combining uppercase, lowercase, digits, and symbols with no patterns like "123" or birth years.',
        exampleTr: 'Zayıf: ali2014 | Güçlü: MaviBalik!94#Yuzgec',
        exampleEn: 'Weak: alex2014 | Strong: BlueFin!94#Reef',
        tipTr: 'Her hesap için farklı parola seç; adını, okul numaranı ve doğum tarihini şifrene yazma.',
        tipEn: 'Use a unique password for each account and keep personal info out of it.'
    },
    {
        id: 'two_fa',
        icon: '📲',
        catKey: 'privacy',
        categoryTr: 'Şifre & Gizlilik',
        categoryEn: 'Passwords & Privacy',
        termTr: 'İki Adımlı Doğrulama (2FA)',
        termEn: 'Two-Factor Authentication (2FA)',
        aliases: ['iki adımlı doğrulama', 'doğrulama kodu', '2fa'],
        simpleTr: 'Kapıda tek kilit yerine iki kilit kullanmak gibidir: önce şifren, sonra tek kullanımlık gizli kod!',
        simpleEn: 'Like locking your door with two different locks: first your password, then a one-time code.',
        defTr: 'Bir hesaba giriş yaparken yalnızca parolayı bilmeyi yeterli görmeyip, telefona veya doğrulama uygulamasına gelen geçici kodu da isteyen ek koruma katmanıdır.',
        defEn: 'A security check requiring both your password and a temporary code sent to your trusted device.',
        exampleTr: 'Şifreni bilen biri bile telefonuna gelen 6 haneli kodu bilmeden hesabına giremez.',
        exampleEn: 'Even if someone learns your password, they cannot enter without the 6-digit code.',
        tipTr: 'SMS veya e-posta ile gelen doğrulama kodunu asla arkadaşına bile gönderme.',
        tipEn: 'Never share one-time verification codes with anyone—even if a message sounds urgent.'
    },
    {
        id: 'privacy',
        icon: '🛡️',
        catKey: 'privacy',
        categoryTr: 'Şifre & Gizlilik',
        categoryEn: 'Passwords & Privacy',
        termTr: 'Kişisel Veri ve Mahremiyet',
        termEn: 'Personal Data & Privacy',
        aliases: ['kişisel veri', 'gizlilik', 'mahremiyet', 'kişisel bilgi'],
        simpleTr: 'Ev adresin, telefonun, okulun ve fotoğrafın gibi sadece sana ve ailene özel kalması gereken bilgilerdir.',
        simpleEn: 'Information about you—like your address, phone, school, and photos—that should stay private.',
        defTr: 'Seni doğrudan veya dolaylı olarak tanımaya yarayan kimlik, konum, okul, iletişim, aile bilgisi ve görsellerin korunması hakkıdır.',
        defEn: 'Your right to keep identifying details such as full name, school, location, phone, and photos protected.',
        exampleTr: 'Oyun sohbetinde "Hangi okula gidiyorsun, evin nerede?" sorularını yanıtlamamak mahremiyeti korur.',
        exampleEn: 'Refusing to share your school name or home neighborhood in game chat protects your privacy.',
        tipTr: 'Oyunlarda gerçek adın yerine kod adı kullan; profil fotoğrafını ve konum paylaşımını kapalı tut.',
        tipEn: 'Use a codename instead of your full name and keep location sharing off.'
    },
    {
        id: 'digital_footprint',
        icon: '👣',
        catKey: 'privacy',
        categoryTr: 'Şifre & Gizlilik',
        categoryEn: 'Passwords & Privacy',
        termTr: 'Dijital Ayak İzi',
        termEn: 'Digital Footprint',
        aliases: ['dijital ayak izi', 'ayak izi'],
        simpleTr: 'Kumsalda yürürken bıraktığın izler gibi, internette paylaştığın ve yazdığın her şey de geride bir iz bırakır.',
        simpleEn: 'Every photo, comment, or search you make online leaves tracks behind, like footprints in sand.',
        defTr: 'İnternette bıraktığın yorumlar, beğeniler, paylaştığın fotoğraflar ve ziyaret ettiğin sitelerin oluşturduğu kalıcı dijital geçmiştir.',
        defEn: 'The trail of posts, comments, likes, and uploads you leave behind on the internet over time.',
        exampleTr: 'Bir fotoğrafı silsen bile bir başkası ekran görüntüsü almış olabilir.',
        exampleEn: 'Even if you delete a photo later, someone else may have already saved or captured it.',
        tipTr: '"Paylaş" tuşuna basmadan önce 5 saniye dur: "Bunu sınıf panosunda herkesin görmesini ister miydim?" diye sor.',
        tipEn: 'Pause 5 seconds before posting and ask: "Would I want my whole school to see this next year?"'
    },
    {
        id: 'cookies_settings',
        icon: '⚙️',
        catKey: 'privacy',
        categoryTr: 'Şifre & Gizlilik',
        categoryEn: 'Passwords & Privacy',
        termTr: 'Gizlilik Ayarları ve Çerezler',
        termEn: 'Privacy Settings & Cookies',
        aliases: ['gizlilik ayarları', 'çerez', 'konum'],
        simpleTr: 'Hesabının penceresine perde takmak gibidir; seni kimlerin görebileceğine sen karar verirsin.',
        simpleEn: 'Privacy settings act like curtains on your window—you decide who can see inside.',
        defTr: 'Sosyal medya veya oyun hesaplarında paylaşımlarını yalnızca arkadaşlarına açma, etiket onaylama ve konum/çerez izinlerini sınırlama seçenekleridir.',
        defEn: 'Account controls that limit who sees your posts, turn off location tracking, and manage site cookies.',
        exampleTr: 'Profil görünürlüğünü "Herkes" yerine "Yalnızca Arkadaşlar" yapmak yabancıların mesaj atmasını önler.',
        exampleEn: 'Changing visibility from "Public" to "Friends Only" blocks strangers from snooping.',
        tipTr: 'Yeni bir uygulama açtığında ilk iş gizlilik ayarlarını kontrol et ve gereksiz izinleri (mikrofon, konum) kapat.',
        tipEn: 'Check privacy settings first in any new app and turn off unnecessary permissions.'
    },
    {
        id: 'social_engineering',
        icon: '🎭',
        catKey: 'safety',
        categoryTr: 'Güvenlik & Zorbalık',
        categoryEn: 'Safety & Bullying',
        termTr: 'Sosyal Mühendislik',
        termEn: 'Social Engineering',
        aliases: ['sosyal mühendislik', 'social engineering', 'manipülasyon'],
        simpleTr: 'Bilgisayarı değil insanı kandırma oyunudur; "Acil yardım et!" ya da "Müdürüm" diyerek seni ikna etmeye çalışırlar.',
        simpleEn: 'Tricking people instead of hacking computers—by pretending to be a friend, winner, or authority.',
        defTr: 'Korkutma, acele ettirme, merak uyandırma veya yetkili/tanıdık gibi davranma yoluyla kurbandan parola ya da bilgi alma tekniğidir.',
        defEn: 'Manipulating people through urgency, fear, flattery, or impersonation to extract secrets or money.',
        exampleTr: '"Ben okul müdürüyüm, sisteme giremiyorum hemen şifreni yaz" mesajı bir sosyal mühendislik tuzağıdır.',
        exampleEn: 'A message saying "I am the principal, send me your login right now!" is social engineering.',
        tipTr: 'Gerçek bir yetkili veya öğretmen asla senden şifreni istemez; şüpheli isteği mutlaka başka kanaldan doğrula.',
        tipEn: 'Real teachers or support teams will never ask for your password.'
    },
    {
        id: 'malware',
        icon: '🦠',
        catKey: 'safety',
        categoryTr: 'Güvenlik & Zorbalık',
        categoryEn: 'Safety & Bullying',
        termTr: 'Zararlı Yazılım (Malware)',
        termEn: 'Malware',
        aliases: ['zararlı yazılım', 'zararlı dosya', 'virüs', 'malware'],
        simpleTr: 'Bilgisayar veya tabletin içine gizlice girip işleri bozan görünmez dijital mikroplar gibidir.',
        simpleEn: 'Harmful hidden programs that sneak onto devices like digital germs to break or steal things.',
        defTr: 'Cihaza izinsiz yüklenerek dosyaları bozan, şifreleri çalan veya ekranı kilitleyen virüs, truva atı ve casus yazılımların genel adıdır.',
        defEn: 'Malicious software (viruses, trojans, spyware, ransomware) that harms devices or steals private data.',
        exampleTr: 'Ücretsiz hile programı indirirken bilgisayarın yavaşlaması ve sürekli reklam pencereleri açılması.',
        exampleEn: 'Downloading a "free game cheat" that suddenly floods your screen with pop-ups.',
        tipTr: 'Yalnızca resmî uygulama mağazalarından ve ailenin onayıyla dosya indir.',
        tipEn: 'Download apps only from official stores with a parent or teacher\'s permission.'
    },
    {
        id: 'firewall',
        icon: '🧱',
        catKey: 'safety',
        categoryTr: 'Güvenlik & Zorbalık',
        categoryEn: 'Safety & Bullying',
        termTr: 'Güvenlik Duvarı (Firewall)',
        termEn: 'Firewall',
        aliases: ['güvenlik duvarı', 'firewall'],
        simpleTr: 'Bilgisayarının kapısında bekleyip "Zararlılar giremez!" diyen süper kahraman koruyucudur.',
        simpleEn: 'A gatekeeper standing at your device\'s door to keep bad connections out.',
        defTr: 'Cihaza veya ağa gelen ve giden veri paketlerini kurallara göre denetleyerek izinsiz ya da zararlı bağlantıları engelleyen güvenlik sistemidir.',
        defEn: 'A security shield that inspects incoming and outgoing traffic and blocks unauthorized connections.',
        exampleTr: 'Okul bilgisayarlarında zararlı sitelerin açılmasını güvenlik duvarı engeller.',
        exampleEn: 'School firewalls block unsafe downloads and dangerous websites automatically.',
        tipTr: 'Cihazındaki güvenlik duvarı ve antivirüs ayarlarını kapatma uyarısı veren programlara asla güvenme.',
        tipEn: 'Never trust a site or download that asks you to turn off your firewall.'
    },
    {
        id: 'impersonation',
        icon: '🦊',
        catKey: 'safety',
        categoryTr: 'Güvenlik & Zorbalık',
        categoryEn: 'Safety & Bullying',
        termTr: 'Sahte Hesap ve Kimlik Taklidi',
        termEn: 'Fake Account & Impersonation',
        aliases: ['sahte hesap', 'taklit', 'kimlik taklidi'],
        simpleTr: 'Başkasının fotoğrafını ve adını alıp o kişiymiş gibi davranan maskeli kullanıcıdır.',
        simpleEn: 'Someone wearing another person\'s name and picture as a mask online.',
        defTr: 'Bir arkadaşının, ünlünün veya kurumun adını/profil resmini kopyalayarak insanları kandıran veya arkadaşını zor durumda bırakan sahte hesaptır.',
        defEn: 'An account copying someone else\'s photo or name to deceive followers or harm someone\'s reputation.',
        exampleTr: 'Bir sınıf arkadaşının adıyla açılan sahte hesabın grupta kırıcı sözler yazması.',
        exampleEn: 'A fake profile using a classmate\'s photo to send mean messages to friends.',
        tipTr: 'Takip etmeden ve inanmadan önce hesabın gerçek sahibine yüz yüze sor; sahte hesabı platforma şikâyet et.',
        tipEn: 'Verify with your friend in person and report the impersonating account.'
    },
    {
        id: 'cyberbullying',
        icon: '🛑',
        catKey: 'safety',
        categoryTr: 'Güvenlik & Zorbalık',
        categoryEn: 'Safety & Bullying',
        termTr: 'Siber Zorbalık',
        termEn: 'Cyberbullying',
        aliases: ['siber zorbalık', 'zorbalık', 'cyberbullying'],
        simpleTr: 'Telefon veya bilgisayar kullanarak birini bilerek üzmek, alay etmek, dışlamak ya da korkutmaktır.',
        simpleEn: 'Using phones, games, or chats to repeatedly hurt, mock, exclude, or scare someone.',
        defTr: 'Dijital ortamlarda bir kişiyi kasıtlı şekilde küçük düşürme, tehdit etme, dedikodu yayma, gruptan dışlama veya izinsiz görüntüsünü paylaşma davranışıdır.',
        defEn: 'Intentional, repeated harm online through insults, exclusion, threats, rumors, or non-consensual photo sharing.',
        exampleTr: 'Bir arkadaşının düşerken çekilen fotoğrafıyla dalga geçen yorumlar yapmak veya onu gruptan atmak.',
        exampleEn: 'Mocking someone\'s awkward photo in a class group chat or excluding them on purpose.',
        tipTr: 'Asla karşılık verme; arkadaşını destekle, ekran görüntüsü al, zorbayı engelle ve güvendiğin bir yetişkine anlat.',
        tipEn: 'Don\'t retaliate—support the person targeted, take screenshots, block, and tell a trusted adult.'
    },
    {
        id: 'upstander',
        icon: '🤝',
        catKey: 'safety',
        categoryTr: 'Güvenlik & Zorbalık',
        categoryEn: 'Safety & Bullying',
        termTr: 'Siber Tanık ve Destekçi Olma',
        termEn: 'Bystander vs. Upstander',
        aliases: ['destek', 'tanık', 'izleyici', 'bildir'],
        simpleTr: 'Bir arkadaşına kötü davranılırken seyirci kalmamak, yanında olup ona destek olmaktır.',
        simpleEn: 'Choosing not to just watch when someone is bullied—standing with them kindly and getting help.',
        defTr: 'Zorbalığa gülmek veya sessiz kalmak ("seyirci") yerine paylaşımı yaymamak, mağdura iyi davranmak ve yetişkine/platforma bildirmektir ("destekçi").',
        defEn: 'Refusing to laugh along or stay silent; instead refusing to forward harm, supporting the target, and reporting.',
        exampleTr: 'Kötü bir yorumu beğenmemek ve "Yanındayım, bunu öğretmene birlikte bildirelim" demek.',
        exampleEn: 'Refusing to like hurtful comments and offering to report the post together with an adult.',
        tipTr: 'Sessiz kalmak veya "şaka" diye gülmek zorbayı cesaretlendirir; tek bir destek mesajı her şeyi değiştirebilir.',
        tipEn: 'Even one kind supportive message helps the target feel safe and not alone.'
    },
    {
        id: 'digital_evidence',
        icon: '📸',
        catKey: 'safety',
        categoryTr: 'Güvenlik & Zorbalık',
        categoryEn: 'Safety & Bullying',
        termTr: 'Ekran Görüntüsü ve Dijital Kanıt',
        termEn: 'Screenshot & Evidence',
        aliases: ['ekran görüntüsü', 'kanıt', 'şahit'],
        simpleTr: 'Kötü bir mesaj veya sayfa kaybolmadan önce fotoğrafını çekip yetişkine göstermek için saklamaktır.',
        simpleEn: 'Saving a picture of a harmful message before it disappears so adults can help you.',
        defTr: 'Siber zorbalık, tehdit veya dolandırıcılık mesajlarını hemen silmek yerine tarih/kullanıcı adı görünecek şekilde ekran görüntüsüyle kayıt altına almaktır.',
        defEn: 'Capturing screenshots (including username & timestamp) of bullying or scams instead of deleting proof.',
        exampleTr: 'Seni tehdit eden bir hesabı engellemeden önce mesajların ekran görüntüsünü alıp velinle/öğretmeninle paylaşmak.',
        exampleEn: 'Taking a screenshot of threatening messages before blocking the user and showing your parent or teacher.',
        tipTr: 'Kanıtı yalnızca seni korumaya yardımcı olacak ailen ve öğretmeninle paylaş; herkese yayma.',
        tipEn: 'Share saved screenshots only with trusted adults or reporting tools—do not repost publicly.'
    },
    {
        id: 'copyright',
        icon: '©️',
        catKey: 'license',
        categoryTr: 'Telif & Lisans',
        categoryEn: 'Copyright & Licenses',
        termTr: 'Telif Hakkı (©) ve İntihal',
        termEn: 'Copyright (©) & Plagiarism',
        aliases: ['telif hakkı', 'telif', 'intihal', 'copyright'],
        simpleTr: 'Bir resmi, şarkıyı veya yazıyı yapan kişinin emeğine saygı duymak; izin almadan "Ben yaptım" dememektir.',
        simpleEn: 'Respecting the creator of a drawing, song, or story and never claiming it is yours.',
        defTr: 'Bir eserin sahibine ait yasal koruma hakkıdır (©). Başkasının yazısını, fotoğrafını veya kodunu kaynak göstermeden kendininmiş gibi kullanmak intihaldir.',
        defEn: 'Legal protection giving creators rights over their work. Presenting someone else\'s work as yours is plagiarism.',
        exampleTr: 'Sunumuna © Tüm Hakları Saklıdır yazan bir fotoğrafı filigranını kırparak koymak telif ihlalidir.',
        exampleEn: 'Cropping out a creator\'s watermark from a © copyrighted photo violates copyright.',
        tipTr: 'İnternetteki her görsel ücretsiz değildir; izin iste veya açık lisanslı kaynak kullan.',
        tipEn: 'Always check whether an image allows reuse before putting it in your project.'
    },
    {
        id: 'creative_commons',
        icon: '🏷️',
        catKey: 'license',
        categoryTr: 'Telif & Lisans',
        categoryEn: 'Copyright & Licenses',
        termTr: 'Creative Commons (CC) Etiketleri',
        termEn: 'Creative Commons (CC) Tags',
        aliases: ['creative commons', 'cc by', 'cc0', 'lisans'],
        simpleTr: 'Eserlerin üzerindeki "Nasıl kullanabilirsin?" etiketleridir; tıpkı oyuncak kutusundaki kurallar gibi!',
        simpleEn: 'Clear permission stickers showing whether you must give credit, cannot sell, or can remix.',
        defTr: 'BY (eser sahibine atıf yap), NC (ticari amaçla kullanma), SA (değiştirirsen aynı lisansla paylaş), ND (üzerinde değişiklik yapma), CC0 (tamamen serbest kamu malı).',
        defEn: 'BY = give credit, NC = non-commercial only, SA = share remixes under same license, ND = no changes, CC0 = public domain.',
        exampleTr: 'CC BY 4.0 müzik kullandığında video açıklamasında eserin adını, yazarını ve CC BY 4.0 bağlantısını yazarsın.',
        exampleEn: 'When using a CC BY 4.0 image in your slides, list the title, author, source, and license.',
        tipTr: 'Okul projelerinde açık kaynak/CC araması yaparak hem emeğe saygı göster hem güvenle üret.',
        tipEn: 'Read every letter in the CC tag (BY, NC, SA, ND) before reusing media.'
    },
    {
        id: 'open_source',
        icon: '💻',
        catKey: 'license',
        categoryTr: 'Telif & Lisans',
        categoryEn: 'Copyright & Licenses',
        termTr: 'Açık Kaynak Yazılım (MIT & GPL)',
        termEn: 'Open Source Licenses (MIT & GPL)',
        aliases: ['mit', 'gpl', 'açık kaynak'],
        simpleTr: 'Yazılımcıların "Kodu inceleyebilir ve kendi projende kullanabilirsin, ama lisans notunu sakla" dediği paylaşım türüdür.',
        simpleEn: 'Code shared so others can learn and build with it—just keep the license rules intact.',
        defTr: 'MIT lisansı, telif ve lisans metni korunduğu sürece kodun serbestçe kullanılmasına izin verir. GPL ise bu kodla yapılan türev yazılımların da açık kaynaklı kalmasını şart koşar.',
        defEn: 'MIT lets you reuse code if you include its copyright notice; GPL requires distributed derivatives to stay open source too.',
        exampleTr: 'Bir oyun motorunu (Phaser) kullanırken proje lisans manifestosunda MIT lisansını ve yazarını belirtmek.',
        exampleEn: 'Listing Phaser under MIT in your project\'s Asset & License Manifest gives proper credit.',
        tipTr: 'Kod kullanırken lisans dosyasını (LICENSE) asla silme ve adını emeğin gerçek sahibine ver.',
        tipEn: 'Never delete license notices when reusing open-source libraries.'
    },
    {
        id: 'ai_literacy',
        icon: '🤖',
        catKey: 'ai',
        categoryTr: 'Yapay Zekâ',
        categoryEn: 'AI & Media',
        termTr: 'Yapay Zekâ (Artificial Intelligence)',
        termEn: 'Artificial Intelligence (AI)',
        aliases: ['yapay zekâ', 'yapay zeka', 'sohbet botu'],
        simpleTr: 'Çok fazla örnekten örüntü öğrenerek yazı yazabilen, resim çizebilen veya soru yanıtlayabilen akıllı bilgisayar programıdır; ama her şeyi bilmez!',
        simpleEn: 'Smart software trained on huge amounts of data to write, draw, or answer—yet it can still make mistakes!',
        defTr: 'Verilerden örüntüler çıkararak metin, görsel ve ses üreten sistemlerdir. Gerçek insanlar gibi düşünmez ve doğruluğu garanti etmez; girdiğiniz bilgiler sistem tarafından kaydedilebilir.',
        defEn: 'Systems that generate text, images, and audio from data patterns. They do not verify truth like humans and may log prompts.',
        exampleTr: 'Ödev için sohbet botundan fikir alıp kendi cümlelerinle yazmak ve hangi AI aracını kullandığını not düşmek.',
        exampleEn: 'Using an AI tool to brainstorm ideas, fact-checking answers, and disclosing AI assistance.',
        tipTr: 'Yapay zekâ sohbet kutularına adını, adresini, okulunu veya fotoğrafını asla yazma!',
        tipEn: 'Never paste your real name, school, home address, or private photos into an AI chatbot.'
    },
    {
        id: 'deepfake',
        icon: '🎬',
        catKey: 'ai',
        categoryTr: 'Yapay Zekâ',
        categoryEn: 'AI & Media',
        termTr: 'Deepfake ve Ses Klonlama',
        termEn: 'Deepfake & Voice Cloning',
        aliases: ['deepfake', 'ses klonlama', 'sahte video'],
        simpleTr: 'Yapay zekânın birinin yüzünü veya sesini başka bir videoya takıp söylemediği bir şeyi söylemiş gibi göstermesidir.',
        simpleEn: 'AI tricks that swap someone\'s face or copy their voice so it looks or sounds like them when it isn\'t.',
        defTr: 'Gerçek bir kişinin yüzünü, mimiklerini veya sesini yapay zekâyla taklit ederek sahte video ve ses kayıtları üretme tekniğidir.',
        defEn: 'AI-synthesized video or audio mimicking a real person\'s face or voice without their involvement.',
        exampleTr: 'Annenin sesine çok benzeyen bir kaydın "Acil doğrulama kodunu gönder!" demesi bir ses klonlama dolandırıcılığı olabilir.',
        exampleEn: 'A voice message sounding just like your parent asking urgently for a verification code.',
        tipTr: 'Şaşırtıcı video veya acil sesli isteklerde başka bir kanaldan (bilinen telefon numarası/yüz yüze) mutlaka teyit al.',
        tipEn: 'Verify urgent voice or video requests using a known phone number or in-person check.'
    },
    {
        id: 'ai_bias',
        icon: '🔍',
        catKey: 'ai',
        categoryTr: 'Yapay Zekâ',
        categoryEn: 'AI & Media',
        termTr: 'Uydurma Kaynak ve Yapay Zekâ Önyargısı',
        termEn: 'AI Hallucinations & Bias',
        aliases: ['uydurma kaynak', 'önyargı', 'halüsinasyon'],
        simpleTr: 'Yapay zekâ bazen emin görünerek var olmayan kitap isimleri uydurabilir veya hep tek tip resimler çizebilir.',
        simpleEn: 'AI can confidently invent fake book titles or repeat unfair stereotypes from old examples.',
        defTr: 'Yapay zekâ modelleri bilmediği konuda "halüsinasyon" görerek sahte kaynak uydurabilir; ayrıca eğitim verisindeki kalıp yargıları (önyargıları) tekrarlayabilir.',
        defEn: 'AI can hallucinate nonexistent citations or amplify social biases found in its training datasets.',
        exampleTr: '"Dalgıç çiz" dediğinde hep erkek, "hemşire çiz" dediğinde hep kadın çizmesi eğitim verisindeki önyargıyı gösterir.',
        exampleEn: 'An AI drawing only one gender for a profession reflects dataset bias rather than reality.',
        tipTr: 'AI bilgilerini en az 2 güvenilir ansiklopedi veya resmî kaynakla karşılaştırmadan ödevine koyma.',
        tipEn: 'Always cross-check AI facts and citations in trusted encyclopedias or official sites.'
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

export function annotateGlossaryHTML(htmlString) {
    if (!htmlString || typeof htmlString !== 'string') return htmlString || '';

    const usedIds = new Set();
    const aliasPairs = [];
    GLOSSARY_TERMS.forEach((entry) => {
        entry.aliases.forEach((alias) => {
            aliasPairs.push({ alias, id: entry.id });
        });
    });
    aliasPairs.sort((a, b) => b.alias.length - a.alias.length);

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
