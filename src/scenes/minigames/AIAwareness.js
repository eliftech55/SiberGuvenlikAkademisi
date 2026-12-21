import { QuizMapScene } from './QuizMapScene';

export class AIAwareness extends QuizMapScene {
    constructor() {
        super('AIAwareness', {
            title: 'Yansıma Körfezi: Yapay Zekâ Farkındalığı',
            badgeId: 'ai_awareness_guardian',
            miniGameMode: 'mirror_orbs',
            chapterLabel: 'YANSIMA KÖRFEZİ • SORGULA',
            mapIcon: '🔮',
            homeIcon: '🏠',
            theme: {
                primary: 0xbca7ff,
                secondary: 0x20d6c7,
                panel: 0x171536,
                tile: 0x343063,
                line: 0x6555a6,
                text: '#e9e4ff',
                choiceIcons: ['⚠️', '🔍', '🧠']
            },
            intro: 'Yansıma Körfezi’nde her şey olduğundan farklı görünebilir. Siber Balık’ın güvenli evine ulaşması için yapay zekâ içeriklerini sorgula, doğrula ve bilinçli kararlar ver.',
            questions: [
                { title: 'Okul bahçesine yüzen dev balina', situation: 'Resif Haber Panosu’nda “Mavi Balina okul bahçesine yüzdü!” başlıklı etkileyici bir fotoğraf dolaşıyor. Işık ve yüzgeçler biraz tuhaf.', options: [
                    { text: 'Kaynağa bakar ve başka güvenilir yayınlarda var mı diye kontrol ederim. Ters görsel arama ile ilk nereden yayıldığını öğrenmeye çalışırım.', correct: true },
                    { text: 'Hemen paylaşırım, çok güzel.', feedback: 'Doğrulamadan paylaşmak yanlış bilgiyi yayabilir.' },
                    { text: 'Gerçekçi göründüğü için doğrudur.', feedback: 'Yapay zekâ görselleri çok gerçekçi olabilir; tuhaflık tek başına kesin kanıt değildir.' }
                ] },
                { title: 'Arkadaşının yüzü, başka bir video', situation: 'Yengeç Kıskaç, Deniz Atı Ela’nın yüzünü yapay zekâ ile komik bir dans videosuna yerleştirip resife gönderdi.', options: [
                    { text: 'İletirim, çok komik.', feedback: 'Birinin yüzünü izinsiz kullanmak ve yaymak zarar verir.' },
                    { text: 'İletmem; Ela’ya haber verir, videoyu bildirir ve güvendiğim yetişkine söylerim.', correct: true },
                    { text: 'Ben de arkadaşlarımla aynısını yaparım.', feedback: 'Bu davranış zorbalığa dönüşebilir.' }
                ] },
                { title: 'Annenin sesiyle gelen acil mesaj', situation: 'Annenin sesiyle bir sesli mesaj geliyor: “Telefonum bozuldu, acil, şu koda ihtiyacım var, hemen gönder!” Ses çok benziyor.', options: [
                    { text: 'Hemen kodu gönderirim, annem.', feedback: 'Ses taklit edilebilir; acele ettirmek dolandırıcılık işareti olabilir.' },
                    { text: 'Mesajdaki numaraya geri yazıp sorarım.', feedback: 'Aynı kanal da sahte olabilir.' },
                    { text: 'Kod göndermem; annemi bildiğim numaradan arar veya yüz yüze doğrularım.', correct: true }
                ] },
                { title: 'Sohbet robotunun uydurduğu kaynak', situation: 'Ödevin için sohbet robotu “Okyanus Atlası, 2019” adlı bir kaynak verdi. Aradığında bulamıyorsun.', options: [
                    { text: 'Aynen ödevime yazarım.', feedback: 'Kaynak gerçek olmayabilir.' },
                    { text: 'Kaynağın var olup olmadığını arar, bilgiyi güvenilir başka kaynakla doğrularım.', correct: true },
                    { text: 'Kaynağı silip bilgiyi olduğu gibi alırım.', feedback: 'Doğrulamadan alınan bilgi yine yanlış olabilir.' }
                ] },
                { title: 'Ödev ve yapay zekâ beyanı', situation: 'Ödevin için bir sohbet robotundan yardım aldın. Bu durumda ne yapmalısın?', options: [
                    { text: '“Kendim yazdım” derim.', feedback: 'Bu yanlış beyan olur.' },
                    { text: 'Hiçbir şey yazmam, fark etmezler.', feedback: 'Fark edilmese bile dürüst davranmak gerekir.' },
                    { text: 'Hangi aracı ve hangi amaçla kullandığımı belirtir, bilgiyi doğrular ve kendi anladığımla yeniden yazarım.', correct: true }
                ] },
                { title: 'Fazla mükemmel bir arkadaş', situation: 'Oyunda yeni bir Yunus Balığı “arkadaş” okulunu, adresini ve fotoğrafını soruyor. Profil fotoğrafı fazla mükemmel görünüyor.', options: [
                    { text: 'Veririm, arkadaşım olsun.', feedback: 'Tanımadığın biri gerçek olmayabilir.' },
                    { text: 'Önce o fotoğraf göndersin, sonra ben.', feedback: 'Karşılıklı paylaşım bunu güvenli yapmaz.' },
                    { text: 'Kişisel bilgi vermem, ailemle konuşur, hesabı engeller ve bildiririm.', correct: true }
                ] },
                { title: 'Sohbet robotuna sır verme', situation: 'Ödev yardımı için sohbet robotuna tam adını, okulunu, adresini ve notlarını yazmak üzeresin.', options: [
                    { text: 'Yazarım, robot nasıl olsa bir makine.', feedback: 'Yazdığın bilgiler kaydedilebilir veya paylaşılabilir.' },
                    { text: 'Kişisel bilgilerimi yazmam; gerekirse genel bir örnek ya da takma bilgi kullanırım.', correct: true },
                    { text: 'Sadece telefon numaramı yazarım.', feedback: 'Telefon numarası da kişisel veridir.' }
                ] },
                { title: 'Resmî görünümlü sahte duyuru', situation: 'Panoda “Yarın okullar tatil” yazan resmî görünümlü bir duyuru var, ancak kaynak yok.', options: [
                    { text: 'Hemen paylaşırım.', feedback: 'Yanlış bilgi yayılabilir.' },
                    { text: 'Çok profesyonel görünüyor, doğrudur.', feedback: 'Profesyonel görünüm doğruluk kanıtı değildir.' },
                    { text: 'Okulun ve resmî kurumların duyurularından kontrol eder, doğrulamadan paylaşmam.', correct: true }
                ] },
                { title: 'Kendi yapay zekâ görselini paylaşma', situation: 'Yapay zekâ ile mercan resmi ürettin ve paylaşmak istiyorsun.', options: [
                    { text: '“Ben çizdim” derim.', feedback: 'Bu yanlış beyan olur.' },
                    { text: 'Etiket yazmazsam daha çok beğenilir.', feedback: 'İnsanları yanıltmamak beğeniden daha önemlidir.' },
                    { text: '“Yapay zekâ ile üretildi” diye belirtir ve kullandığım aracı yazarım.', correct: true }
                ] },
                { title: 'Önyargılı çıktı', situation: 'Yapay zekâya “dalgıç” çizdirince hep erkek, “hemşire” çizdirince hep kadın çıkıyor.', options: [
                    { text: 'Yapay zekâ biliyor, doğrudur.', feedback: 'Yapay zekâ eğitim verisindeki önyargıları tekrar edebilir.' },
                    { text: 'Çıktıyı sorgular, farklı kaynaklarla karşılaştırır, gerekirse düzenler veya reddederim.', correct: true },
                    { text: 'Yapay zekâyı hiç kullanmam.', feedback: 'Hiç kullanmamak yerine sorgulayarak kullanmak daha iyi bir yaklaşımdır.' }
                ] }
            ]
        });
    }

    createSceneAtmosphere(width, height) {
        const bay = this.add.graphics().setDepth(3);
        bay.fillStyle(0x302067, 0.25);
        bay.fillRect(0, 70, width, height - 70);
        bay.fillStyle(0x5446a0, 0.2);
        bay.fillEllipse(width / 2, height - 30, width * 0.72, 92);

        [
            { x: 60, y: 226, size: 58, color: 0x7d6ee8 },
            { x: width - 62, y: 252, size: 70, color: 0x36c8d0 },
            { x: 90, y: 365, size: 34, color: 0xf0a7ff },
            { x: width - 82, y: 390, size: 42, color: 0x7de8d7 }
        ].forEach((reflection) => {
            bay.lineStyle(2, reflection.color, 0.7);
            bay.strokeCircle(reflection.x, reflection.y, reflection.size / 2);
            bay.strokeCircle(reflection.x, reflection.y, reflection.size / 3);
            this.add.text(reflection.x, reflection.y, '✦', { fontSize: '20px', fill: '#ffffff' }).setOrigin(0.5).setDepth(4);
        });

        this.add.text(70, 112, '◈ YANSIYAN SULAR ◈', {
            fontSize: '11px', fill: '#d7cfff', fontStyle: 'bold', letterSpacing: 1
        }).setDepth(110);
    }

    drawQuestionIllustration(panel, question, theme) {
        const art = this.add.container(-418, -18);
        const mirror = this.add.graphics();
        mirror.fillStyle(0x29245c, 0.96);
        mirror.fillRoundedRect(-91, -151, 182, 290, 16);
        mirror.lineStyle(3, theme.primary, 1);
        mirror.strokeRoundedRect(-91, -151, 182, 290, 16);
        mirror.lineStyle(1, 0x7de8d7, 0.7);
        mirror.strokeCircle(0, -38, 60);
        mirror.strokeCircle(0, -38, 43);
        art.add(mirror);
        art.add(this.add.text(0, -82, '◈', { fontSize: '34px', fill: '#ffffff' }).setOrigin(0.5));
        art.add(this.add.text(0, -32, 'AI', { fontSize: '38px', fill: '#d7cfff', fontStyle: 'bold' }).setOrigin(0.5));
        art.add(this.add.text(0, 18, 'GERÇEK Mİ?\nYANSIMA MI?', {
            fontSize: '15px', fill: '#ffffff', fontStyle: 'bold', align: 'center', lineSpacing: 3
        }).setOrigin(0.5));
        art.add(this.add.text(0, 78, 'Kaynağı kontrol et\nBaşka yoldan doğrula', {
            fontSize: '11px', fill: '#7de8d7', align: 'center', fontStyle: 'bold', lineSpacing: 3
        }).setOrigin(0.5));
        art.add(this.add.text(0, 163, question.title, {
            fontSize: '12px', fill: '#e9e4ff', fontStyle: 'bold', align: 'center',
            wordWrap: { width: 190 }
        }).setOrigin(0.5));
        panel.add(art);
    }
}
