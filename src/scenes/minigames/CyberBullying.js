import { QuizMapScene } from './QuizMapScene';

export class CyberBullying extends QuizMapScene {
    constructor() {
        super('CyberBullying', {
            title: 'Mercan Resifi: Siber Zorbalık',
            badgeId: 'cyber_bullying_guardian',
            intro: 'Siber Balık, Mercan Resifi’nde zorbalıkla karşılaşan arkadaşlarına destek olup güvenli eve dönmek istiyor. Doğru yanıtlarla haritayı tamamla.',
            questions: [
                { title: 'Sürüden dışlanan deniz yıldızı', situation: 'Deniz Yıldızı Deniz’in mesajlarına kahkaha bırakılıyor ve onsuz yeni bir grup kuruluyor. Arkadaşın olarak ne yaparsın?', options: [
                    { text: 'Yüzüp geçerim, bana ne.', feedback: 'Sessiz kalmak zorbalığın sürmesine izin verir.' },
                    { text: 'Sürüye aynı şekilde karşılık veririm.', feedback: 'Karşılık vermek olayı büyütür; sen de zorbalığa katılmış olursun.' },
                    { text: 'Deniz’e destek olur, ekran görüntüsü alır ve Bilge Kaplumbağa’ya giderim.', correct: true }
                ] },
                { title: 'Dalbadaki komik an', situation: 'Deniz Atı Ela’nın düşerken çekilen fotoğrafı komik bir yazıyla Dalga Panosu’nda paylaşıldı. Fotoğraf sana da ulaştı.', options: [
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
}
