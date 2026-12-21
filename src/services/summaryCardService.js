import { ACADEMY_GAMES } from '../config/academyCatalog.js';
import { getLocalProfile } from './authService.js';
import { settingsService } from './settingsService.js';
import { GAME_EN_META, GAME_TR_RULES } from './i18nService.js';
import { buildFishSVG, FISH_COLOR_PALETTES, FISH_TYPES, normalizeFishColor, normalizeFishType } from './fishSvgBuilder.js';

const CARD_ACCENTS = [
    { border: '#38bdf8', bg: 'rgba(14, 165, 233, 0.16)', pill: '#0284c7' },
    { border: '#f472b6', bg: 'rgba(236, 72, 153, 0.16)', pill: '#be185d' },
    { border: '#facc15', bg: 'rgba(234, 179, 8, 0.16)',   pill: '#a16207' },
    { border: '#34d399', bg: 'rgba(16, 185, 129, 0.16)', pill: '#047857' },
    { border: '#a78bfa', bg: 'rgba(139, 92, 246, 0.16)', pill: '#6d28d9' },
    { border: '#fb923c', bg: 'rgba(249, 115, 22, 0.16)', pill: '#c2410c' }
];

function getFishDisplayMeta(profile, lang) {
    const color = normalizeFishColor(profile?.metaData?.color);
    const type = normalizeFishType(profile?.metaData?.type);
    const palette = FISH_COLOR_PALETTES[color];

    const enColors = { blue: 'Blue', green: 'Green', orange: 'Orange', red: 'Red', pink: 'Pink', brown: 'Brown', grey: 'Grey' };
    const enTypes = { standard: 'Cyber Fish', puffer: 'Pufferfish', angler: 'Anglerfish', clown: 'Clownfish', skeleton: 'Skeleton Fish' };
    const trTypes = { ...Object.fromEntries(FISH_TYPES.map((tItem) => [tItem.id, tItem.label])), skeleton: 'İskelet Balık' };

    const colorName = lang === 'en' ? (enColors[color] || 'Blue') : (palette.label || 'Mavi');
    const typeName = lang === 'en' ? (enTypes[type] || 'Cyber Fish') : (trTypes[type] || 'Siber Balık');
    return { color, type, palette, colorName, typeName };
}

export function getRememberRules(lang = settingsService.getLang()) {
    return ACADEMY_GAMES.map((game, index) => {
        const en = GAME_EN_META[game.scene];
        return {
            num: index + 1,
            icon: game.badgeIcon,
            title: lang === 'en' && en ? en.name : game.name,
            rule: lang === 'en' && en ? en.rememberRule : (GAME_TR_RULES[game.scene] || game.learningOutcome)
        };
    });
}

export function renderRememberCardPreviewHTML(options = {}) {
    const { staticAvatar = false } = options;
    const lang = settingsService.getLang();
    const settings = settingsService.get();
    const profile = getLocalProfile() || { codename: lang === 'en' ? 'Cadet' : 'Aday', xp: 0, badges: [], completedGames: [], metaData: { color: 'blue', type: 'standard' } };
    const rules = getRememberRules(lang);
    const earnedCount = ACADEMY_GAMES.filter((g) =>
        profile?.badges?.includes(g.badgeId) || profile?.completedGames?.includes(g.scene)
    ).length;

    const { color, type, palette, colorName, typeName } = getFishDisplayMeta(profile, lang);
    const avatarSvg = buildFishSVG({
        type,
        color,
        animated: !staticAvatar,
        width: 112,
        height: 112,
        idPrefix: staticAvatar ? 'remember_print_fish' : 'remember_card_fish'
    });

    const codenameText = profile.codename || (lang === 'en' ? 'Cyber Hero' : 'Siber Kahraman');
    const studentText = settings.teamMode
        ? `${settings.teamName} (${settings.player1Name} & ${settings.player2Name})`
        : `@${codenameText}`;

    const mascotCheer = lang === 'en'
        ? `Hey ${codenameText}! Carry these 10 ocean superpowers everywhere online!`
        : `Selam ${codenameText}! Bu 10 süper siber kural hep cebinde dursun!`;

    return `
        <div class="remember-poster remember-poster-cute" style="--avatar-glow: ${palette.glow}; --avatar-mid: ${palette.mid};">
            <div class="remember-poster-sparkles" aria-hidden="true">🫧 ✨ 🐚 🪸 ⭐</div>

            <div class="remember-hero-banner">
                <div class="remember-avatar-stage">
                    <div class="remember-avatar-ring" style="border-color: ${palette.glow}; box-shadow: 0 0 22px ${palette.glow}66;">
                        <div class="dom-fish-svg-host remember-avatar-host" role="img" aria-label="${colorName} ${typeName}">${avatarSvg}</div>
                    </div>
                    <span class="remember-avatar-chip" style="border-color: ${palette.glow}; color: ${palette.light};">${colorName} · ${typeName}</span>
                </div>

                <div class="remember-hero-copy">
                    <div class="remember-kicker">🐠 ${lang === 'en' ? 'CYBER SECURITY ACADEMY • POCKET SUPERPOWER CARD' : 'SİBER GÜVENLİK AKADEMİSİ • SEVİMLİ CEP POSTERİ'}</div>
                    <h3>${lang === 'en' ? '🛡️ DON\'T FORGET: 10 GOLDEN CYBER RULES' : '🛡️ BUNU UNUTMA: 10 ALTIN SİBER GÜVENLİK KURALI'}</h3>
                    <div class="remember-speech-pill">💬 ${mascotCheer}</div>
                    <div class="remember-meta-pill">
                        <span>👤 ${studentText}</span>
                        <span>⭐ ${profile.xp || 0} XP</span>
                        <span>🏅 ${earnedCount}/${ACADEMY_GAMES.length} ${lang === 'en' ? 'Badges' : 'Rozet'}</span>
                    </div>
                </div>
            </div>

            <ol class="remember-rules-grid">
                ${rules.map((r, idx) => {
                    const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
                    return `
                        <li class="remember-rule-item remember-rule-cute" style="border-color: ${accent.border}; background: linear-gradient(145deg, ${accent.bg}, rgba(4, 20, 42, 0.85));">
                            <span class="remember-rule-num" style="background: ${accent.pill}; border-color: ${accent.border};">${r.icon} #${r.num}</span>
                            <div>
                                <strong>${r.title}</strong>
                                <p>${r.rule}</p>
                            </div>
                        </li>
                    `;
                }).join('')}
            </ol>

            <div class="remember-poster-footer">
                🌊 ${lang === 'en'
                    ? 'CyberAcademyQuest • Pause, check the source, keep secrets safe, and stay kind online!'
                    : 'CyberAcademyQuest • Paylaşmadan önce düşün, kaynağı kontrol et, parolanı koru ve dijital dünyada nazik kal!'}
            </div>
        </div>
    `;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text).split(/\s+/);
    let line = '';
    let currentY = y;
    for (let i = 0; i < words.length; i++) {
        const test = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(test).width > maxWidth && line) {
            ctx.fillText(line, x, currentY);
            line = words[i];
            currentY += lineHeight;
        } else {
            line = test;
        }
    }
    if (line) {
        ctx.fillText(line, x, currentY);
        currentY += lineHeight;
    }
    return currentY;
}

function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function drawCanvasFishAvatar(ctx, cx, cy, scale, type, palette) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Glow backdrop medallion
    const medallionGrad = ctx.createRadialGradient(0, 0, 14, 0, 0, 88);
    medallionGrad.addColorStop(0, `${palette.glow}66`);
    medallionGrad.addColorStop(0.75, 'rgba(6, 30, 58, 0.85)');
    medallionGrad.addColorStop(1, 'rgba(6, 30, 58, 0.96)');
    ctx.fillStyle = medallionGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = palette.glow;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Puffer spikes if puffer
    if (type === 'puffer') {
        ctx.fillStyle = palette.accent;
        ctx.strokeStyle = palette.dark;
        ctx.lineWidth = 2;
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
            ctx.save();
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(42, -5);
            ctx.lineTo(56, 0);
            ctx.lineTo(42, 5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
    }

    // Tail fin
    ctx.fillStyle = palette.fin;
    ctx.strokeStyle = palette.dark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.quadraticCurveTo(-66, -28, -58, -4);
    ctx.lineTo(-52, 0);
    ctx.quadraticCurveTo(-66, 28, -36, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Top fin
    ctx.beginPath();
    ctx.moveTo(-12, -32);
    ctx.quadraticCurveTo(6, -54, 18, -30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Fish body
    const bodyGrad = ctx.createRadialGradient(12, -14, 6, 0, 0, 50);
    bodyGrad.addColorStop(0, palette.light);
    bodyGrad.addColorStop(0.58, palette.mid);
    bodyGrad.addColorStop(1, palette.dark);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    const rx = type === 'puffer' ? 44 : 46;
    const ry = type === 'puffer' ? 40 : 34;
    ctx.ellipse(2, 2, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#0f2942';
    ctx.stroke();

    // Clownfish white bands
    if (type === 'clown') {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(-6, 2, 7, 31, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(16, 2, 6, 27, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Anglerfish glowing lure
    if (type === 'angler') {
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(18, -28);
        ctx.quadraticCurveTo(42, -56, 56, -24);
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(56, -22, 8, 0, Math.PI * 2);
        ctx.fill();
    }

    // Cyberfish antenna & visor
    if (type === 'standard') {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(10, -32);
        ctx.lineTo(14, -48);
        ctx.stroke();
        ctx.fillStyle = palette.glow;
        ctx.beginPath();
        ctx.arc(14, -50, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    // Big cute eye
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(24, -6, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f2942';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(27, -6, 7.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(29, -9, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Cute rosy cheek + smile
    ctx.fillStyle = palette.cheek;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(16, 12, 7.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = '#0f2942';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(34, 9, 8, 0.25, Math.PI * 0.78);
    ctx.stroke();

    ctx.restore();
}

export function downloadRememberCardPNG() {
    const lang = settingsService.getLang();
    const settings = settingsService.get();
    const profile = getLocalProfile() || { codename: lang === 'en' ? 'Cadet' : 'Aday', xp: 0, badges: [], completedGames: [], metaData: { color: 'blue', type: 'standard' } };
    const rules = getRememberRules(lang);
    const earnedCount = ACADEMY_GAMES.filter((g) =>
        profile?.badges?.includes(g.badgeId) || profile?.completedGames?.includes(g.scene)
    ).length;
    const { type, palette, colorName, typeName } = getFishDisplayMeta(profile, lang);

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1660;
    const ctx = canvas.getContext('2d');

    // Ocean gradient background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGrad.addColorStop(0, '#041a35');
    bgGrad.addColorStop(0.5, '#072a52');
    bgGrad.addColorStop(1, '#041326');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle decorative bubbles across background
    const bubbles = [[95, 70, 14], [1110, 95, 18], [1045, 220, 10], [80, 1520, 16], [1135, 1500, 14]];
    bubbles.forEach(([bx, by, br]) => {
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.stroke();
    });

    // Rounded neon poster frame
    roundRectPath(ctx, 22, 22, canvas.width - 44, canvas.height - 44, 28);
    ctx.strokeStyle = '#00f2ff';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Hero banner with Student Fish Avatar
    roundRectPath(ctx, 48, 46, canvas.width - 96, 228, 22);
    ctx.fillStyle = 'rgba(0, 242, 255, 0.12)';
    ctx.fill();
    ctx.strokeStyle = palette.glow;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw Student Avatar on left of Hero Banner
    drawCanvasFishAvatar(ctx, 164, 152, 0.96, type, palette);
    ctx.fillStyle = '#04162d';
    roundRectPath(ctx, 82, 232, 164, 26, 13);
    ctx.fill();
    ctx.strokeStyle = palette.glow;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = palette.light;
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${colorName} · ${typeName}`, 164, 250);
    ctx.textAlign = 'left';

    // Title & Cheer inside Hero Banner
    ctx.fillStyle = '#7ef9ff';
    ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText(
        lang === 'en' ? '🐠 CYBER SECURITY ACADEMY • POCKET POSTER' : '🐠 SİBER GÜVENLİK AKADEMİSİ • SEVİMLİ ÖZET KARTI',
        276,
        92
    );

    ctx.fillStyle = '#f3ff00';
    ctx.font = 'bold 33px "Segoe UI", Arial, sans-serif';
    ctx.fillText(
        lang === 'en' ? "DON'T FORGET: 10 GOLDEN CYBER RULES" : 'BUNU UNUTMA: 10 ALTIN SİBER GÜVENLİK KURALI',
        276,
        136
    );

    const who = settings.teamMode
        ? `${settings.teamName} (${settings.player1Name} & ${settings.player2Name})`
        : `@${profile.codename || (lang === 'en' ? 'Cadet' : 'Aday')}`;
    const cheer = lang === 'en'
        ? `Hi ${profile.codename || 'Hero'}! Keep these 10 ocean safety superpowers with you!`
        : `Selam ${profile.codename || 'Kahraman'}! Bu 10 süper siber kural hep seninle olsun!`;
    ctx.fillStyle = '#ffffff';
    ctx.font = '19px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`💬 ${cheer}`, 276, 180);

    const dateStr = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'tr-TR');
    ctx.fillStyle = '#bae6fd';
    ctx.font = 'bold 19px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`👤 ${who}   |   ⭐ ${profile.xp || 0} XP   |   🏅 ${earnedCount}/${ACADEMY_GAMES.length}   |   📅 ${dateStr}`, 276, 224);

    // 10 colorful rounded rule cards
    const colW = 532;
    const cardH = 232;
    const gapX = 40;
    const gapY = 22;
    const startX = 48;
    const startY = 300;

    rules.forEach((rule, idx) => {
        const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = startX + col * (colW + gapX);
        const y = startY + row * (cardH + gapY);

        roundRectPath(ctx, x, y, colW, cardH, 16);
        ctx.fillStyle = 'rgba(7, 29, 58, 0.9)';
        ctx.fill();
        ctx.strokeStyle = accent.border;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Colored number pill
        roundRectPath(ctx, x + 18, y + 16, 78, 34, 12);
        ctx.fillStyle = accent.pill;
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px "Segoe UI", Arial, sans-serif';
        ctx.fillText(`${rule.icon} #${rule.num}`, x + 28, y + 39);

        // Title
        ctx.fillStyle = '#f3ff00';
        ctx.font = 'bold 21px "Segoe UI", Arial, sans-serif';
        ctx.fillText(rule.title, x + 110, y + 40);

        // Description
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '19px "Segoe UI", Arial, sans-serif';
        wrapCanvasText(ctx, rule.rule, x + 20, y + 84, colW - 40, 29);
    });

    // Footer note
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '18px "Segoe UI", Arial, sans-serif';
    ctx.fillText(
        lang === 'en'
            ? '🌊 CyberAcademyQuest • Think before clicking, verify sources, protect secrets, and ask a trusted adult!'
            : '🌊 CyberAcademyQuest • Paylaşmadan önce düşün, kaynağı doğrula, parolanı koru ve emin olmadığında yetişkine danış!',
        56,
        canvas.height - 44
    );

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = lang === 'en' ? 'cyber-academy-dont-forget-card.png' : 'siber-akademi-bunu-unutma-karti.png';
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();
}

export function printRememberCard() {
    const lang = settingsService.getLang();
    const htmlBody = renderRememberCardPreviewHTML({ staticAvatar: true });
    const win = window.open('', '_blank', 'width=980,height=820');
    if (!win) {
        window.print();
        return;
    }
    win.document.write(`<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<title>${lang === 'en' ? "Don't Forget Summary Card" : 'Bunu Unutma Özet Kartı'}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; margin: 20px; color: #0f172a; background: #ffffff; }
  .remember-poster-sparkles { text-align: right; font-size: 16px; margin-bottom: 4px; }
  .remember-hero-banner { display: flex; gap: 18px; align-items: center; border: 2.5px solid #0284c7; background: #f0f9ff; border-radius: 16px; padding: 14px; margin-bottom: 14px; }
  .remember-avatar-stage { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 120px; }
  .remember-avatar-ring { width: 108px; height: 108px; border-radius: 50%; border: 3px solid #0284c7; display: flex; align-items: center; justify-content: center; background: #e0f2fe; }
  .remember-avatar-host svg { width: 94px; height: 94px; display: block; }
  .remember-avatar-chip { font-size: 11px; font-weight: 800; color: #0369a1 !important; border: 1.5px solid #0284c7; border-radius: 999px; padding: 2px 8px; background: #ffffff; }
  .remember-kicker { font-size: 11px; font-weight: 800; color: #0284c7; letter-spacing: 0.8px; }
  h3 { margin: 4px 0 6px; font-size: 20px; color: #0f172a; }
  .remember-speech-pill { background: #ffffff; border: 1.5px solid #7dd3fc; border-radius: 10px; padding: 6px 10px; font-size: 12px; font-weight: 700; color: #0c4a6e; margin-bottom: 8px; }
  .remember-meta-pill { display: flex; gap: 12px; font-weight: 700; font-size: 12px; color: #0369a1; flex-wrap: wrap; }
  .remember-rules-grid { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .remember-rule-item { border: 2px solid #38bdf8; border-radius: 12px; padding: 10px; display: flex; gap: 10px; background: #f8fafc !important; break-inside: avoid; }
  .remember-rule-num { font-weight: 800; color: #ffffff; background: #0284c7; border-radius: 8px; padding: 3px 8px; font-size: 12px; white-space: nowrap; height: fit-content; }
  .remember-rule-item strong { display: block; margin-bottom: 3px; font-size: 13px; color: #0f172a; }
  .remember-rule-item p { margin: 0; font-size: 12px; line-height: 1.4; color: #334155; }
  .remember-poster-footer { margin-top: 12px; text-align: center; font-size: 12px; font-weight: 700; color: #0369a1; }
  @media print { body { margin: 8mm; } }
</style>
</head>
<body>${htmlBody}<script>window.onload = function() { window.print(); };</script></body>
</html>`);
    win.document.close();
}
