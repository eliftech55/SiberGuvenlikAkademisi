import { ACADEMY_GAMES } from '../config/academyCatalog.js';
import { getLocalProfile } from './authService.js';
import { settingsService } from './settingsService.js';
import { GAME_EN_META, GAME_TR_RULES } from './i18nService.js';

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

export function renderRememberCardPreviewHTML() {
    const lang = settingsService.getLang();
    const settings = settingsService.get();
    const profile = getLocalProfile() || { codename: lang === 'en' ? 'Cadet' : 'Aday', xp: 0, badges: [], completedGames: [] };
    const rules = getRememberRules(lang);
    const earnedCount = ACADEMY_GAMES.filter((g) =>
        profile?.badges?.includes(g.badgeId) || profile?.completedGames?.includes(g.scene)
    ).length;

    const studentText = settings.teamMode
        ? `${settings.teamName} (${settings.player1Name} & ${settings.player2Name})`
        : (profile.codename || (lang === 'en' ? 'Cadet' : 'Aday'));

    return `
        <div class="remember-poster">
            <div class="remember-poster-header">
                <div>
                    <div class="remember-kicker">${lang === 'en' ? 'CYBER SECURITY ACADEMY • POCKET POSTER' : 'SİBER GÜVENLİK AKADEMİSİ • CEP POSTERİ'}</div>
                    <h3>${lang === 'en' ? '🛡️ DON\'T FORGET: 10 GOLDEN CYBER RULES' : '🛡️ BUNU UNUTMA: 10 ALTIN SİBER GÜVENLİK KURALI'}</h3>
                </div>
                <div class="remember-meta-pill">
                    <span>👤 ${studentText}</span>
                    <span>⭐ ${profile.xp || 0} XP</span>
                    <span>🏅 ${earnedCount}/${ACADEMY_GAMES.length}</span>
                </div>
            </div>
            <ol class="remember-rules-grid">
                ${rules.map((r) => `
                    <li class="remember-rule-item">
                        <span class="remember-rule-num">${r.icon} ${r.num}</span>
                        <div>
                            <strong>${r.title}</strong>
                            <p>${r.rule}</p>
                        </div>
                    </li>
                `).join('')}
            </ol>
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

export function downloadRememberCardPNG() {
    const lang = settingsService.getLang();
    const settings = settingsService.get();
    const profile = getLocalProfile() || { codename: lang === 'en' ? 'Cadet' : 'Aday', xp: 0, badges: [], completedGames: [] };
    const rules = getRememberRules(lang);
    const earnedCount = ACADEMY_GAMES.filter((g) =>
        profile?.badges?.includes(g.badgeId) || profile?.completedGames?.includes(g.scene)
    ).length;

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1560;
    const ctx = canvas.getContext('2d');

    // Deep Ocean Card Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGrad.addColorStop(0, '#041428');
    bgGrad.addColorStop(0.5, '#072242');
    bgGrad.addColorStop(1, '#03101f');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer neon border
    ctx.strokeStyle = '#00f2ff';
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    // Header banner
    ctx.fillStyle = 'rgba(0, 242, 255, 0.12)';
    ctx.fillRect(48, 48, canvas.width - 96, 150);
    ctx.strokeStyle = 'rgba(0, 242, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, canvas.width - 96, 150);

    ctx.fillStyle = '#00f2ff';
    ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText(lang === 'en' ? 'CYBER SECURITY ACADEMY • SUMMARY CARD' : 'SİBER GÜVENLİK AKADEMİSİ • BUNU UNUTMA KARTI', 74, 92);

    ctx.fillStyle = '#f3ff00';
    ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
    ctx.fillText(lang === 'en' ? 'DON\'T FORGET: 10 GOLDEN CYBER RULES' : 'BUNU UNUTMA: 10 ALTIN SİBER GÜVENLİK KURALI', 74, 138);

    const who = settings.teamMode
        ? `${settings.teamName} (${settings.player1Name} & ${settings.player2Name})`
        : (profile.codename || (lang === 'en' ? 'Cadet' : 'Aday'));
    ctx.fillStyle = '#e2f7ff';
    ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
    const dateStr = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'tr-TR');
    ctx.fillText(`👤 ${who}   |   ⭐ ${profile.xp || 0} XP   |   🏅 ${earnedCount}/${ACADEMY_GAMES.length}   |   📅 ${dateStr}`, 74, 178);

    // Rules 2-column grid (5 rows x 2 columns)
    const colW = 532;
    const cardH = 228;
    const gapX = 40;
    const gapY = 22;
    const startX = 48;
    const startY = 226;

    rules.forEach((rule, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = startX + col * (colW + gapX);
        const y = startY + row * (cardH + gapY);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fillRect(x, y, colW, cardH);
        ctx.strokeStyle = 'rgba(0, 242, 255, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, colW, cardH);

        // Number badge
        ctx.fillStyle = '#f3ff00';
        ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
        ctx.fillText(`${rule.num}. ${rule.title}`, x + 20, y + 40);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '20px "Segoe UI", Arial, sans-serif';
        wrapCanvasText(ctx, rule.rule, x + 20, y + 78, colW - 40, 29);
    });

    // Footer note
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px "Segoe UI", Arial, sans-serif';
    ctx.fillText(
        lang === 'en'
            ? 'CyberAcademyQuest • Stay cautious, verify sources, protect privacy, and ask a trusted adult when unsure.'
            : 'CyberAcademyQuest • Dikkatli ol, kaynağı doğrula, kişisel verilerini koru ve emin olmadığında güvenilir bir yetişkine danış.',
        56,
        canvas.height - 46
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
    const htmlBody = renderRememberCardPreviewHTML();
    const win = window.open('', '_blank', 'width=960,height=780');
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
  body { font-family: 'Segoe UI', Arial, sans-serif; margin: 24px; color: #0f172a; background: #ffffff; }
  .remember-poster-header { border-bottom: 3px solid #0284c7; padding-bottom: 12px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 12px; }
  .remember-kicker { font-size: 11px; font-weight: 800; color: #0284c7; letter-spacing: 0.8px; }
  h3 { margin: 4px 0 0; font-size: 22px; color: #0f172a; }
  .remember-meta-pill { display: flex; gap: 12px; font-weight: 700; font-size: 13px; color: #0369a1; }
  .remember-rules-grid { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .remember-rule-item { border: 1.5px solid #94a3b8; border-radius: 10px; padding: 12px; display: flex; gap: 10px; break-inside: avoid; }
  .remember-rule-num { font-weight: 800; color: #0284c7; font-size: 15px; white-space: nowrap; }
  .remember-rule-item strong { display: block; margin-bottom: 4px; font-size: 14px; }
  .remember-rule-item p { margin: 0; font-size: 13px; line-height: 1.45; color: #334155; }
  @media print { body { margin: 10mm; } }
</style>
</head>
<body>${htmlBody}<script>window.onload = function() { window.print(); };</script></body>
</html>`);
    win.document.close();
}
