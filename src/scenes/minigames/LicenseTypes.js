import { QuizMapScene } from './QuizMapScene';

export class LicenseTypes extends QuizMapScene {
    constructor() {
        super('LicenseTypes', {
            title: 'Hazine Adası: Lisans Türleri',
            badgeId: 'license_navigator',
            miniGameMode: 'treasure_catch',
            chapterLabel: 'HAZİNE ADASI • ETİKETİ OKU',
            mapIcon: '🪙',
            homeIcon: '🏠',
            theme: {
                primary: 0xffd166,
                secondary: 0x00b981,
                panel: 0x102a43,
                tile: 0x31546b,
                line: 0x9b6b39,
                text: '#fff1c7',
                choiceIcons: ['🔒', '©️', '🧭']
            },
            intro: 'Hazine Adası’nda her sandığın bir lisans etiketi var. Etiketi okuyup doğru kararlarla Siber Balık’ın güvenli ev haritasını tamamla.',
            questions: [
                { title: 'Kilitli sandık: © Tüm hakları saklıdır', situation: 'Bir mercan fotoğrafının köşesinde “© Tüm hakları saklıdır” yazıyor. Sununda kullanmak istiyorsun.', options: [
                    { text: 'İnternette olan her şey serbesttir, kullanırım.', feedback: 'İnternette olmak serbest olmak demek değildir.' },
                    { text: 'Yazıyı kapatıp kendi fotoğrafımmış gibi koyarım.', feedback: 'Başkalarının eserini sahiplenmek intihaldir.' },
                    { text: 'Sahibinden izin ister veya lisansı uygun başka görsel ararım.', correct: true }
                ] },
                { title: 'Deniz feneri etiketi: CC BY', situation: 'Görselde “CC BY 4.0” etiketi var. Bu görseli kullanırken ne yapmalısın?', options: [
                    { text: 'Hiçbir şey yazmadan kullanırım.', feedback: 'CC BY atıf ister.' },
                    { text: 'Eser adını, sahibini, kaynağı ve lisansı belirtirim.', correct: true },
                    { text: 'Kendi adımı yazarım.', feedback: 'Eser başkasına aittir.' }
                ] },
                { title: 'Ticaret yasak etiketi: CC BY-NC', situation: 'CC BY-NC müziğini reklam geliri olan kanalında kullanmak istiyorsun.', options: [
                    { text: 'Atıf yazarsam yeter.', feedback: 'NC şartı, sadece atıf yaparak aşılmaz.' },
                    { text: 'Ticari kullanıma izin veren müzik seçer veya izin alırım.', correct: true },
                    { text: 'Gelirin bir kısmını veririm.', feedback: 'Bu, lisans izni yerine geçmez.' }
                ] },
                { title: 'Aynı dalga etiketi: CC BY-SA', situation: 'CC BY-SA metni düzenleyip poster yaptın. Posteri nasıl yayımlamalısın?', options: [
                    { text: 'Kendi çalışmamdır, © koyarım.', feedback: 'SA şartını ihlal edersin.' },
                    { text: 'Atıf yapar ve yeni çalışmayı CC BY-SA ile yayımlarım.', correct: true },
                    { text: 'Değiştirdiğim için atıf gerekmez.', feedback: 'Atıf şartı devam eder.' }
                ] },
                { title: 'Dokunma etiketi: CC BY-ND', situation: 'CC BY-ND karikatüre balon ve renk ekleyip paylaşmak istiyorsun.', options: [
                    { text: 'Atıf yeterlidir.', feedback: 'ND, değişikliğe izin vermez.' },
                    { text: 'Değiştirmeden, atıfla paylaşırım; değiştirmek için izin isterim.', correct: true },
                    { text: 'Az değiştirdim, fark etmezler.', feedback: 'Değişikliğin az olması izin gereğini kaldırmaz.' }
                ] },
                { title: 'Açık sandık: CC0', situation: 'Bir fotoğrafın lisansı “CC0”. Bu fotoğrafı nasıl kullanabilirsin?', options: [
                    { text: 'İzin ve zorunlu atıf olmadan kullanabilirim; kaynak yazmak yine iyi bir alışkanlıktır.', correct: true },
                    { text: 'CC0 için mutlaka ücret ödemem gerekir.', feedback: 'CC0 kullanım için ücret gerektirmez.' },
                    { text: 'Sahibinin adı olmadan paylaşmak her zaman suçtur.', feedback: 'CC0’da atıf zorunlu değildir.' }
                ] },
                { title: 'Pusula yönergesi: MIT', situation: 'MIT lisanslı hazır kodu deniz altı oyununa eklemek istiyorsun.', options: [
                    { text: 'Ücretsiz olduğu için hiçbir şey yapmam.', feedback: 'Lisans metnini ve telif bildirimini korumak gerekir.' },
                    { text: 'Lisans metnini ve telif bildirimini koruyarak kullanırım.', correct: true },
                    { text: 'Kodu “ben yazdım” diye paylaşırım.', feedback: 'Başkalarının kodunu sahiplenmek intihaldir.' }
                ] },
                { title: 'Ortak harita: GPL', situation: 'GPL lisanslı kodla yaptığın oyunu paylaşırken kaynak kodunu gizlemek istiyorsun.', options: [
                    { text: 'Kodu kapatıp satarım.', feedback: 'GPL, dağıtımda aynı özgürlüklerin korunmasını ister.' },
                    { text: 'Oyunu GPL ile ve kaynak kodunu açarak paylaşırım; istemiyorsam uygun başka lisans seçerim.', correct: true },
                    { text: 'Küçük bir kısım olduğu için sorun olmaz.', feedback: 'Parçanın küçük olması lisans şartını kendiliğinden kaldırmaz.' }
                ] },
                { title: 'Süreli mühür: deneme sürümü', situation: 'Video programının 30 günlük denemesi bitti. Arkadaşın “crack” linki gönderdi.', options: [
                    { text: 'İndiririm, herkes yapıyor.', feedback: 'Korsan yazılım hukuki risk ve zararlı yazılım içerebilir.' },
                    { text: 'Saati geri alırım.', feedback: 'Bu da lisans kısıtlamasını aşmaya çalışmaktır.' },
                    { text: 'Ücretsiz/açık kaynak alternatif veya öğrenci/okul lisansı ararım.', correct: true }
                ] },
                { title: 'Kaptan lisansı: tek kullanıcı', situation: 'Tasarım uygulamasının tek kullanıcılı lisansı var. Arkadaşların hesabı paylaşmak istiyor.', options: [
                    { text: 'Hesabı herkesle paylaşırız.', feedback: 'Tek kullanıcılı lisans buna izin vermeyebilir.' },
                    { text: 'Kaç kişi, cihaz ve hangi amaç için izin verildiğini okur; öğretmenime sorarım.', correct: true },
                    { text: 'Koşulları okumadan kabul ederim.', feedback: 'Kabul ettiğin koşullara uymak zorundasın.' }
                ] }
            ]
        });
    }

    createSceneAtmosphere(width, height) {
        const island = this.add.graphics().setDepth(3);
        island.fillStyle(0xc68a4a, 0.22);
        island.fillEllipse(90, height - 42, 220, 92);
        island.fillEllipse(width - 90, height - 42, 220, 92);
        island.fillStyle(0xf5c96a, 0.32);
        island.fillEllipse(width / 2, height - 20, width * 0.8, 74);

        const chest = this.add.image(78, 124, 'chest_closed').setScale(0.16).setDepth(5).setAlpha(0.9);
        this.tweens.add({ targets: chest, y: 116, duration: 1500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        this.add.text(78, 157, 'HAZİNE', { fontSize: '10px', fill: '#ffe8a3', fontStyle: 'bold' }).setOrigin(0.5).setDepth(6);

        const compass = this.add.container(width - 75, 122).setDepth(5);
        const ring = this.add.circle(0, 0, 26, 0x1a344a, 0.95).setStrokeStyle(3, 0xffd166);
        const needle = this.add.triangle(0, -4, 0, -18, 8, 8, -8, 8, 0xffd166);
        compass.add([ring, needle]);
        this.tweens.add({ targets: compass, angle: 8, duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        this.add.text(width - 75, 157, 'PUSULA', { fontSize: '10px', fill: '#fff1c7', fontStyle: 'bold' }).setOrigin(0.5).setDepth(6);
    }

    drawQuestionIllustration(panel, question, theme) {
        const art = this.add.container(-418, -18);
        const parchment = this.add.graphics();
        parchment.fillStyle(0xffd98a, 0.96);
        parchment.fillRoundedRect(-91, -151, 182, 290, 16);
        parchment.lineStyle(3, 0x9b6b39, 1);
        parchment.strokeRoundedRect(-91, -151, 182, 290, 16);
        art.add(parchment);

        const chest = this.add.image(0, -60, 'chest_closed').setScale(0.22);
        art.add(chest);
        art.add(this.add.text(0, -8, 'LİSANS ETİKETİNİ\nOKU!', {
            fontSize: '17px', fill: '#55351f', fontStyle: 'bold', align: 'center', lineSpacing: 3
        }).setOrigin(0.5));

        const labels = [
            { text: 'CC', x: -52, color: 0xffffff },
            { text: 'BY', x: -17, color: 0x8de0a9 },
            { text: 'SA', x: 18, color: 0x8ec9ff },
            { text: 'NC', x: 53, color: 0xffbc70 }
        ];
        labels.forEach((label) => {
            const circle = this.add.circle(label.x, 42, 15, label.color).setStrokeStyle(2, 0x17304d);
            const text = this.add.text(label.x, 42, label.text, { fontSize: '9px', fill: '#17304d', fontStyle: 'bold' }).setOrigin(0.5);
            art.add([circle, text]);
        });
        art.add(this.add.text(0, 82, 'İzin • Atıf • Paylaşım\nkoşullarını kontrol et', {
            fontSize: '11px', fill: '#55351f', align: 'center', fontStyle: 'bold', lineSpacing: 3
        }).setOrigin(0.5));
        art.add(this.add.text(0, 163, question.title, {
            fontSize: '12px', fill: '#fff1c7', fontStyle: 'bold', align: 'center',
            wordWrap: { width: 190 }
        }).setOrigin(0.5));
        panel.add(art);
    }

}
