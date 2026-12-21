export const ASSET_MANIFEST_ENTRIES = [
    // Libraries & Fonts
    {
        id: 'lib-phaser',
        category: 'library',
        name: 'Phaser 3 (v3.80.1)',
        path: 'package.json -> phaser',
        source: 'Phaser Studio Inc. (Richard Davey)',
        license: 'MIT License',
        attributionTr: 'Oyun motoru, fizik ve sahne yönetimi. MIT Lisansı ile açık kaynaklıdır.',
        attributionEn: 'HTML5 game engine, physics, and scene management. Open-source under MIT License.'
    },
    {
        id: 'lib-firebase',
        category: 'library',
        name: 'Firebase Web SDK (v12.18.0)',
        path: 'package.json -> firebase',
        source: 'Google LLC',
        license: 'Apache License 2.0',
        attributionTr: 'Firestore bulut veri kaydı ve Firebase Authentication altyapısı.',
        attributionEn: 'Cloud Firestore persistence and Firebase Authentication infrastructure.'
    },
    {
        id: 'lib-supabase',
        category: 'library',
        name: 'Supabase JS Client (v2.39.7)',
        path: 'package.json -> @supabase/supabase-js',
        source: 'Supabase Inc.',
        license: 'MIT License',
        attributionTr: 'İsteğe bağlı yedek istemci kütüphanesi (MIT Lisansı).',
        attributionEn: 'Optional client library included in dependencies (MIT License).'
    },
    {
        id: 'lib-vite',
        category: 'library',
        name: 'Vite (v8.0.11)',
        path: 'package.json -> vite',
        source: 'Evan You & Vite Contributors',
        license: 'MIT License',
        attributionTr: 'Hızlı geliştirme sunucusu ve üretim paketleyici (MIT Lisansı).',
        attributionEn: 'Frontend build tool and bundler (MIT License).'
    },
    {
        id: 'lib-fontawesome',
        category: 'library',
        name: 'Font Awesome 4.7.0',
        path: 'index.html (CDN stylesheet)',
        source: 'Dave Gandy / Fonticons',
        license: 'SIL OFL 1.1 & MIT License',
        attributionTr: 'Hazine Şifresi kilit anahtarı simgesi için kullanılır.',
        attributionEn: 'Icon font used for lock/unlock indicators in Treasure Password.'
    },
    {
        id: 'lib-webspeech',
        category: 'library',
        name: 'Web Speech API (SpeechSynthesis)',
        path: 'src/services/speechService.js',
        source: 'Tarayıcı Yerleşik API (W3C)',
        license: 'W3C Web Standard',
        attributionTr: 'Okuma güçlüğü veya yavaş okuyan öğrenciler için metin seslendirme (👂).',
        attributionEn: 'Browser text-to-speech synthesis for accessible audio reading (👂).'
    },

    // Visual Assets - Kenney Fish Pack
    {
        id: 'vis-kenney-bg',
        category: 'image',
        name: 'Deniz Altı Arka Plan & Kayalıklar (bg_main.png, bg_cliffs.png, background_rock_a/b.png)',
        path: 'public/assets/fishpack/bg_*.png, background_rock_*.png',
        source: 'Kenney.nl — Fish Pack',
        license: 'CC0 1.0 Universal (Public Domain)',
        attributionTr: 'Okyanus sahne arka planları ve paralaks katmanları. Kenney CC0 paketi.',
        attributionEn: 'Underwater background and parallax cliff layers from Kenney Fish Pack (CC0).'
    },
    {
        id: 'vis-kenney-seaweed',
        category: 'image',
        name: 'Yosunlar, Kabarcıklar ve Zemin Taşları (seaweed_*, bubble_*, terrain_*, rock_*, hud_*)',
        path: 'public/assets/fishpack/seaweed_*.png, bubble_*.png, terrain_*.png, rock_*.png, hud_*.png',
        source: 'Kenney.nl — Fish Pack',
        license: 'CC0 1.0 Universal (Public Domain)',
        attributionTr: 'Okyanus yosunları, hava kabarcıkları, kum/toprak zemin ve HUD simgeleri.',
        attributionEn: 'Seaweeds, bubbles, sand/dirt tiles, rocks, and HUD sprites from Kenney Fish Pack (CC0).'
    },
    {
        id: 'vis-kenney-atlas',
        category: 'image',
        name: 'Balık & Çevre Sprite Atlası (fish_spritesheet.png, fish_spritesheet.xml)',
        path: 'public/assets/fishpack/fish_spritesheet.png + .xml',
        source: 'Kenney.nl — Fish Pack',
        license: 'CC0 1.0 Universal (Public Domain)',
        attributionTr: 'Arka plan yosun/kabarcık atlası; CC0 1.0 kapsamında atıfsız serbest kullanım.',
        attributionEn: 'Atlas spritesheet for underwater props and bubbles (CC0 1.0 Universal).'
    },

    // Visual Assets - Custom 3D-Shaded Animated Fish Models
    {
        id: 'vis-custom-fish-models',
        category: 'image',
        name: 'Animasyonlu 4 Balık Modeli (Siber, Balon, Fener, Palyaço + İskelet — 35 Spritesheet)',
        path: 'public/assets/fishpack/fish_sheet_{standard|puffer|angler|clown|skeleton}_{color}.png & fish_*.png/.svg',
        source: 'CyberAcademyQuest (Özel Vektör / Canvas Üretimi - fishSvgBuilder.js)',
        license: 'CC BY 4.0 / MIT (Proje Özgün Varlığı)',
        attributionTr: 'Kuyruk sallama ve göz kırpma kareli 7 renkli yüksek çözünürlüklü balık karakterleri.',
        attributionEn: 'Custom high-res 7-color animated spritesheets & SVGs with tail wag and eye blink.'
    },

    // Visual Assets - Minigame Props
    {
        id: 'vis-chest',
        category: 'image',
        name: 'Hazine Sandıkları (chest_open.png, chest_closed.png, treasure_chest.jpg, treasure_chests_combined.png)',
        path: 'public/assets/chest_*.png, treasure_chest*',
        source: 'CyberAcademyQuest Eğitim Varlığı',
        license: 'CC BY 4.0 (Eğitim Amaçlı)',
        attributionTr: 'Hazine Şifresi mini oyunundaki açılıp kapanan sandık görselleri.',
        attributionEn: 'Open and closed treasure chest graphics for Treasure Password.'
    },
    {
        id: 'vis-treasures',
        category: 'image',
        name: 'Hazine Nesneleri (treasure_diary.png, treasure_key.png, treasure_map.png, treasure_necklace.png, treasure_photos.png, treasure_items.png)',
        path: 'public/assets/treasure_*.png',
        source: 'CyberAcademyQuest Eğitim Varlığı',
        license: 'CC BY 4.0 (Eğitim Amaçlı)',
        attributionTr: 'Parolalarla korunan dijital hazine eşyalarının simgeleri.',
        attributionEn: 'Treasure item icons protected by strong passwords in Treasure Password.'
    },
    {
        id: 'vis-phone-social',
        category: 'image',
        name: 'Akıllı Telefon & Sosyal Ağ Görselleri (phone.png, phone_frame.png, social_bg.png)',
        path: 'public/assets/phone*.png, social_bg.png',
        source: 'CyberAcademyQuest Eğitim Varlığı',
        license: 'CC BY 4.0 (Eğitim Amaçlı)',
        attributionTr: 'Sosyal Mühendislik ve Gizlilik Yapılandırıcı ekran çerçeveleri.',
        attributionEn: 'Smartphone frame and background UI art used in Social Engineering.'
    },
    {
        id: 'vis-firewall-fx',
        category: 'image',
        name: 'Temizlik & Efekt Görselleri (supurge.png, toz.png, dust.png, flare.gif, flare_glow.png, fishing-net.webp, favicon.ico)',
        path: 'public/assets/supurge.png, toz.png, dust.png, flare*, fishing-net.webp, public/favicon.ico',
        source: 'CyberAcademyQuest Eğitim Varlığı',
        license: 'CC BY 4.0 (Eğitim Amaçlı)',
        attributionTr: 'Zararlı Yazılım Temizliği vakum/toz efektleri ve sandık parlamaları.',
        attributionEn: 'Vacuum, dust, sparkle flare effects, and site icon.'
    },

    // Audio Assets
    {
        id: 'aud-ocean',
        category: 'audio',
        name: 'Okyanus Ortam Müziği (ocean.mp3)',
        path: 'public/assets/sounds/ocean.mp3',
        source: 'CyberAcademyQuest Ses Kütüphanesi (Royalty-Free / CC0)',
        license: 'CC0 1.0 / Eğitim Kullanımı',
        attributionTr: 'Kampüs ve oyunlar sırasında çalan sakin deniz altı arka plan sesi.',
        attributionEn: 'Ambient underwater background loop managed by audioService.'
    },
    {
        id: 'aud-sfx-ui',
        category: 'audio',
        name: 'Arayüz ve Etkileşim Sesleri (click.ogg, select.ogg, move.ogg, bubble.ogg)',
        path: 'public/assets/sounds/{click,select,move,bubble}.ogg',
        source: 'Kenney Audio / OpenGameArt (CC0 1.0)',
        license: 'CC0 1.0 Universal',
        attributionTr: 'Düğme tıklama, seçim ve baloncuk ses efektleri.',
        attributionEn: 'Button click, selection, move, and speech-bubble sound effects (CC0).'
    },
    {
        id: 'aud-sfx-feedback',
        category: 'audio',
        name: 'Doğru / Hata / Seviye Sesleri (correct.ogg, error.ogg, level-up.mp3)',
        path: 'public/assets/sounds/{correct.ogg,error.ogg,level-up.mp3}',
        source: 'OpenGameArt / Freesound (CC0 1.0)',
        license: 'CC0 1.0 Universal',
        attributionTr: 'Görev başarısı, hata uyarısı ve seviye yükselme geri bildirim sesleri.',
        attributionEn: 'Correct answer, error alert, and level-up feedback audio effects (CC0).'
    },
    {
        id: 'aud-sfx-action',
        category: 'audio',
        name: 'Mesaj & Yüzme Sesleri (message.mp3, sent-message.mp3, swim.mp3)',
        path: 'public/assets/sounds/{message,sent-message,swim}.mp3',
        source: 'Freesound / CC0 Ses Arşivi',
        license: 'CC0 1.0 Universal',
        attributionTr: 'Sosyal mühendislik bildirimleri ve balık yüzme efekt sesi.',
        attributionEn: 'Incoming message alerts and swimming motion sound effects (CC0).'
    }
];
