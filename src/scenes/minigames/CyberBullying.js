import { QuizMapScene } from './QuizMapScene';

export class CyberBullying extends QuizMapScene {
    constructor() {
        super('CyberBullying', {
            title: 'Mercan Resifi: Siber Zorbalık',
            badgeId: 'cyber_bullying_guardian',
            miniGameMode: 'reef_dash',
            chapterLabel: 'MERCAN RESİFİ • DESTEK OL',
            mapIcon: '🪸',
            homeIcon: '🐚',
            theme: {
                primary: 0xff72b7,
                secondary: 0x00c88a,
                panel: 0x101d3b,
                tile: 0x203a61,
                line: 0x6b4f92,
                text: '#dff7ff',
                choiceIcons: ['🙈', '⚡', '🤝']
            },
            intro: 'Siber Balık, Mercan Resifi’nde zorbalıkla karşılaşan arkadaşlarına destek olup güvenli eve dönmek istiyor. Doğru yanıtlarla haritayı tamamla.',
            questions: [
                { title: 'Sürüden dışlanan deniz yıldızı', situation: 'Deniz Yıldızı Deniz’in mesajlarına kahkaha bırakılıyor ve onsuz yeni bir grup kuruluyor. Arkadaşın olarak ne yaparsın?', options: [
                    { text: 'Yüzüp geçerim, bana ne.', feedback: 'Sessiz kalmak zorbalığın sürmesine izin verir.' },
                    { text: 'Sürüye aynı şekilde karşılık veririm.', feedback: 'Karşılık vermek olayı büyütür; sen de zorbalığa katılmış olursun.' },
                    { text: 'Deniz’e destek olur, ekran görüntüsü alır ve Bilge Kaplumbağa’ya giderim.', correct: true }
                ] },
                { title: 'Dalış dersindeki komik an', situation: 'Deniz Atı Ela’nın düşerken çekilen fotoğrafı komik bir yazıyla Dalga Panosu’nda paylaşıldı. Fotoğraf sana da ulaştı.', options: [
                    { text: 'Ben de arkadaşlarıma iletirim, herkes gülüyor.', feedback: 'İletmek yayılmayı büyütür. Görüntü için izin gerekir.' },
                    { text: 'İletmem, Ela’ya haber verir ve kaldırılması için öğretmene söylerim.', correct: true },
                    { text: 'Sadece kendi cihazımdan silerim.', feedback: 'İyi bir başlangıçtır ama fotoğraf panoda durmaya devam eder.' }
                ] },
                { title: 'Sahte ahtapot hesabı', situation: 'Ahtapot Ada’nın imzasını ve resmini kullanan sahte hesap, arkadaşlarına kırıcı mesajlar gönderiyor.', options: [
                    { text: 'Ben de sahte hesap açıp karşılık veririm.', feedback: 'Bu yol seni de sorunun parçası yapar.' },
                    { text: 'Görmezden gelirim.', feedback: 'Hesap kapanmazsa Ada’nın itibarı zarar görebilir.' },
                    { text: 'Hesabı bildirir, kanıt alır, arkadaşları uyarır ve bir yetişkine söylerim.', correct: true }
                ] },
                { title: 'Batık Gemi Avı’nda hakaret', situation: 'Çevrim içi oyunda takım kaybedince Köpekbalığı Kaan seni toplu sohbette aşağılıyor.', options: [
                    { text: 'Daha büyük hakaretle karşılık veririm.', feedback: 'Kavga büyür ve hesabın da cezalanabilir.' },
                    { text: 'Kaan’ı susturur veya engeller, oyunun bildirme düğmesini kullanırım.', correct: true },
                    { text: 'Oyunu bırakır, kimseye söylemem.', feedback: 'Bildirmezsen aynı kişi başkalarına da zarar verebilir.' }
                ] },
                { title: 'Şişe mesajıyla tehdit', situation: 'Fener Balığı Kerem, Zeynep’e “Ödevimi yapmazsan özel mesajlarını resife gösteririm” diye yazıyor.', options: [
                    { text: 'İsteneni yaparım.', feedback: 'Tehdide boyun eğmek tehdidin devam etmesine yol açabilir.' },
                    { text: 'Mesajı silip unuturum.', feedback: 'Silmek kanıtı da yok eder.' },
                    { text: 'Cevap vermem, ekran görüntüsünü saklar ve güvendiğim yetişkine söylerim.', correct: true }
                ] },
                { title: 'Gizemli denizanası', situation: 'Kimliği belirsiz bir Denizanası her gece “Seni izliyorum” diye rahatsız edici mesajlar gönderiyor.', options: [
                    { text: 'Kim olduğunu tahmin edip resifte suçlarım.', feedback: 'Yanlış kişiyi suçlama riski vardır.' },
                    { text: 'Her mesaja “dur” yazarım.', feedback: 'Cevap vermek karşı tarafı cesaretlendirebilir.' },
                    { text: 'Engeller, mesajları saklar, gizliliği kısıtlar ve ailemle konuşurum.', correct: true }
                ] },
                { title: 'Dedikodu dalgası', situation: 'İtiraf Resifi’nde Yusuf’un sınavda kopya çektiği yazılmış; ancak hiçbir kanıt yok.', options: [
                    { text: '“Bence doğru” yazıp paylaşırım.', feedback: 'Doğrulanmamış bilgiyi yaymak zorbalığa katılmaktır.' },
                    { text: 'Paylaşmam, sayfaya şikâyet eder ve Yusuf’a haber veririm.', correct: true },
                    { text: 'Yoruma “yalancı” yazarım.', feedback: 'Hakaretle karşılık vermek yeni bir zorbalık olur.' }
                ] },
                { title: 'Seyirci mi, destekçi mi?', situation: 'Mürekkep Balığı Mert’in paylaşımının altında alaycı yorumlar var ve çok beğeni alıyor.', options: [
                    { text: 'Beğenirim, komik.', feedback: 'Beğeni de zorbalığa katılım olabilir.' },
                    { text: 'Hiçbir şey yapmam.', feedback: 'Sessiz seyirci olmak Mert’e yardımcı olmaz.' },
                    { text: 'Beğenmem, yorumları bildirir, Mert’e destek olur ve yetişkine söylerim.', correct: true }
                ] },
                { title: 'Yeni görünüm, alaycı dalgalar', situation: 'Defne’nin yeni görünüm fotoğrafının altına alaycı yorumlar geliyor.', options: [
                    { text: 'Fotoğrafı silip kimseye söylemem.', feedback: 'Yalnız kalmak durumu kötüleştirebilir.' },
                    { text: 'Sert cevap yazarım.', feedback: 'Tartışma tırmanabilir.' },
                    { text: 'Kanıt alır, yorumları yönetir, yapanları engeller ve destek alırım.', correct: true }
                ] },
                { title: 'Şaka mı, zorbalık mı?', situation: 'Pelin, arkadaşının şifresini biliyor ve onun adına utandırıcı bir grup mesajı atmayı düşünüyor.', options: [
                    { text: 'Atarım, sadece şaka.', feedback: 'Karşı taraf gülmüyorsa şaka değildir.' },
                    { text: 'Atmam; şifresini değiştirmesini söylerim ve onu utandıracak bir şey yapmam.', correct: true },
                    { text: 'Atar, sonra “şakaydı” derim.', feedback: 'Zarar verdikten sonra “şaka” demek zararı ortadan kaldırmaz.' }
                ] }
            ]
        });
    }

    createSceneAtmosphere(width, height) {
        const reef = this.add.graphics().setDepth(3);
        reef.fillStyle(0x31245d, 0.22);
        reef.fillRect(0, 70, width, height - 70);
        reef.fillStyle(0x2f164f, 0.85);
        reef.fillEllipse(72, height - 45, 150, 74);
        reef.fillEllipse(width - 68, height - 48, 170, 80);
        this.drawCoral(reef, 55, height - 60, 0xff5f8f, 1.1);
        this.drawCoral(reef, width - 55, height - 58, 0xffa24c, 0.95);
        this.drawCoral(reef, width - 180, height - 45, 0x9b6cff, 0.7);

        [
            { x: 70, y: 225, text: '💬', tint: '#ff9fcf' },
            { x: width - 70, y: 250, text: '🛡️', tint: '#9de7ff' },
            { x: 80, y: 330, text: '🤝', tint: '#b9ffd8' }
        ].forEach((bubble, index) => {
            const g = this.add.graphics().setDepth(4);
            g.fillStyle(0x10294a, 0.9);
            g.fillRoundedRect(bubble.x - 25, bubble.y - 20, 50, 40, 14);
            g.lineStyle(2, index === 0 ? 0xff72b7 : 0x7dd3fc, 0.8);
            g.strokeRoundedRect(bubble.x - 25, bubble.y - 20, 50, 40, 14);
            this.add.text(bubble.x, bubble.y, bubble.text, { fontSize: '20px' }).setOrigin(0.5).setDepth(5);
        });
    }

    drawQuestionIllustration(panel, question, theme) {
        const art = this.add.container(-418, -18);
        const coral = this.add.graphics();
        coral.fillStyle(0x163456, 0.7);
        coral.fillEllipse(0, 125, 200, 70);
        this.drawCoral(coral, -60, 150, 0xff5f8f, 0.72);
        this.drawCoral(coral, 55, 154, 0xffa24c, 0.58);
        this.drawCoral(coral, 90, 154, 0x9b6cff, 0.42);
        art.add(coral);

        const fish = this.add.text(-3, 36, '🐟', { fontSize: '54px' }).setOrigin(0.5);
        const friend = this.add.text(-75, 88, '⭐', { fontSize: '32px' }).setOrigin(0.5);
        const support = this.add.text(72, 88, '🤝', { fontSize: '30px' }).setOrigin(0.5);
        art.add([fish, friend, support]);

        const bubble = this.add.graphics();
        bubble.fillStyle(0xffffff, 0.96);
        bubble.fillRoundedRect(-90, -92, 180, 70, 16);
        bubble.fillTriangle(-5, -22, 12, -22, 8, -5);
        bubble.lineStyle(2, theme.primary, 1);
        bubble.strokeRoundedRect(-90, -92, 180, 70, 16);
        art.add(bubble);
        art.add(this.add.text(0, -58, 'DESTEK OL\n• Kanıt al\n• Bildir\n• Yalnız kalma', {
            fontSize: '12px', fill: '#17304d', fontStyle: 'bold', align: 'center', lineSpacing: 2
        }).setOrigin(0.5));

        art.add(this.add.text(0, 163, question.title, {
            fontSize: '12px', fill: '#dff7ff', fontStyle: 'bold', align: 'center',
            wordWrap: { width: 190 }
        }).setOrigin(0.5));
        panel.add(art);
    }

    drawCoral(graphics, x, y, color, scale) {
        graphics.lineStyle(8 * scale, color, 0.95);
        graphics.beginPath();
        graphics.moveTo(x, y);
        graphics.lineTo(x - 8 * scale, y - 50 * scale);
        graphics.moveTo(x, y - 14 * scale);
        graphics.lineTo(x + 23 * scale, y - 70 * scale);
        graphics.moveTo(x + 4 * scale, y - 28 * scale);
        graphics.lineTo(x - 30 * scale, y - 82 * scale);
        graphics.strokePath();
        graphics.fillStyle(color, 0.9);
        graphics.fillCircle(x - 8 * scale, y - 52 * scale, 7 * scale);
        graphics.fillCircle(x + 23 * scale, y - 70 * scale, 7 * scale);
        graphics.fillCircle(x - 30 * scale, y - 82 * scale, 7 * scale);
    }
}
