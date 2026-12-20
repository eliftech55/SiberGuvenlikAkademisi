import { QuizMapScene } from './QuizMapScene';

export class LicenseTypes extends QuizMapScene {
    constructor() {
        super('LicenseTypes', {
            title: 'Hazine Adası: Lisans Türleri',
            badgeId: 'license_navigator',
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

    preload() {
        this.load.image('license_icons_reference', 'assets/license-icons-reference.png');
    }

    create() {
        super.create();
        this.add.image(1100, 70, 'license_icons_reference')
            .setDisplaySize(145, 82)
            .setAlpha(0.92)
            .setDepth(115);
        this.add.text(1100, 113, 'CC ikonları', {
            fontSize: '10px', fill: '#dff9ff', fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(116);
    }
}
