export const FISH_COLOR_PALETTES = {
    blue:   { label: 'Mavi',       light: '#6ae8ff', mid: '#0ea5e9', dark: '#0369a1', fin: '#38bdf8', glow: '#00f2ff', cheek: '#ff8fb8', accent: '#bae6fd' },
    green:  { label: 'Yeşil',      light: '#7ef7c9', mid: '#10b981', dark: '#047857', fin: '#34d399', glow: '#00ff88', cheek: '#ff9bb8', accent: '#a7f3d0' },
    orange: { label: 'Turuncu',    light: '#ffd599', mid: '#f97316', dark: '#c2410c', fin: '#fb923c', glow: '#ffaa00', cheek: '#ff8aa8', accent: '#fed7aa' },
    red:    { label: 'Kırmızı',    light: '#ffb3b3', mid: '#ef4444', dark: '#991b1b', fin: '#f87171', glow: '#ff4444', cheek: '#ffc1d1', accent: '#fecaca' },
    pink:   { label: 'Pembe',      light: '#fbcfe8', mid: '#ec4899', dark: '#9d174d', fin: '#f472b6', glow: '#ff44cc', cheek: '#ffe0ee', accent: '#f9a8d4' },
    brown:  { label: 'Kahverengi', light: '#ecd0a8', mid: '#a16207', dark: '#713f12', fin: '#ca8a04', glow: '#eab308', cheek: '#ff9fb4', accent: '#fde68a' },
    grey:   { label: 'Gri',        light: '#f1f5f9', mid: '#64748b', dark: '#334155', fin: '#94a3b8', glow: '#cbd5e1', cheek: '#fda4af', accent: '#e2e8f0' }
};

export const FISH_TYPES = [
    { id: 'standard', label: 'Siber Balık' },
    { id: 'puffer',   label: 'Balon Balığı' },
    { id: 'angler',   label: 'Fener Balığı' },
    { id: 'clown',    label: 'Palyaço Balığı' }
];

let uidCounter = 0;

export function normalizeFishType(type) {
    if (type === 'puffer' || type === 'angler' || type === 'clown' || type === 'skeleton') {
        return type;
    }
    return 'standard';
}

export function normalizeFishColor(color) {
    return FISH_COLOR_PALETTES[color] ? color : 'blue';
}

function renderEyeMarkup(cx, cy, r, p, lidColor, idPrefix, blinkState, animated) {
    const clipId = `${idPrefix}_eyeClip`;
    const irisGradId = `${idPrefix}_irisGrad`;

    let eyelidMarkup = '';
    if (animated) {
        eyelidMarkup = `
            <g class="fish-eyelid-group" clip-path="url(#${clipId})">
                <rect class="fish-eyelid-cover" x="${cx - r - 6}" y="${cy - r - 6}" width="${(r + 6) * 2}" height="${(r + 6) * 2}" fill="${lidColor}" style="transform-origin: ${cx}px ${cy - r - 6}px;" />
                <path class="fish-eyelid-lash" d="M ${cx - r * 0.72} ${cy + r * 0.14} Q ${cx} ${cy + r * 0.56} ${cx + r * 0.72} ${cy + r * 0.14}"
                      fill="none" stroke="#162b42" stroke-width="5.5" stroke-linecap="round" />
            </g>
        `;
    } else if (blinkState === 0.5) {
        eyelidMarkup = `
            <g clip-path="url(#${clipId})">
                <rect x="${cx - r - 6}" y="${cy - r - 6}" width="${(r + 6) * 2}" height="${(r + 6) * 1.12}" fill="${lidColor}" />
                <path d="M ${cx - r - 4} ${cy + 2} Q ${cx} ${cy + r * 0.34} ${cx + r + 4} ${cy + 2}"
                      fill="none" stroke="#162b42" stroke-width="5" stroke-linecap="round" />
            </g>
        `;
    } else if (blinkState >= 1) {
        eyelidMarkup = `
            <g clip-path="url(#${clipId})">
                <rect x="${cx - r - 6}" y="${cy - r - 6}" width="${(r + 6) * 2}" height="${(r + 6) * 2}" fill="${lidColor}" />
                <path d="M ${cx - r * 0.72} ${cy + r * 0.12} Q ${cx} ${cy + r * 0.54} ${cx + r * 0.72} ${cy + r * 0.12}"
                      fill="none" stroke="#162b42" stroke-width="5.5" stroke-linecap="round" />
            </g>
        `;
    }

    return `
        <defs>
            <clipPath id="${clipId}">
                <circle cx="${cx}" cy="${cy}" r="${r - 2}" />
            </clipPath>
            <radialGradient id="${irisGradId}" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#334155"/>
                <stop offset="62%" stop-color="#0f172a"/>
                <stop offset="100%" stop-color="#020617"/>
            </radialGradient>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#17324d" stroke-width="4.5"/>
        <circle cx="${cx + 3}" cy="${cy + 1}" r="${r * 0.64}" fill="url(#${irisGradId})"/>
        <circle cx="${cx + 3}" cy="${cy + 1}" r="${r * 0.32}" fill="${p.glow}" fill-opacity="0.45"/>
        <circle cx="${cx + r * 0.25}" cy="${cy - r * 0.25}" r="${r * 0.22}" fill="#ffffff"/>
        <circle cx="${cx - r * 0.18}" cy="${cy + r * 0.26}" r="${r * 0.1}" fill="#ffffff" fill-opacity="0.85"/>
        ${eyelidMarkup}
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#17324d" stroke-width="4.5"/>
    `;
}

function tailTransformAttr(tailAngle, tailScaleX, pivotX, pivotY) {
    if (!tailAngle && (tailScaleX === 1 || tailScaleX === undefined)) return '';
    const sx = tailScaleX ?? 1;
    return `transform="translate(${pivotX} ${pivotY}) rotate(${tailAngle}) scale(${sx} 1) translate(${-pivotX} ${-pivotY})"`;
}

export function buildFishSVG({
    type = 'standard',
    color = 'blue',
    tailAngle = 0,
    tailScaleX = 1,
    blinkState = 0,
    animated = false,
    width = 512,
    height = 512,
    idPrefix = null,
    className = ''
} = {}) {
    const t = normalizeFishType(type);
    const c = normalizeFishColor(color);
    const p = FISH_COLOR_PALETTES[c];
    const uid = idPrefix || `fish_${++uidCounter}`;

    const commonDefs = `
        <defs>
            <radialGradient id="${uid}_bodyGrad" cx="56%" cy="32%" r="64%" fx="64%" fy="26%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
                <stop offset="18%" stop-color="${p.light}"/>
                <stop offset="60%" stop-color="${p.mid}"/>
                <stop offset="100%" stop-color="${p.dark}"/>
            </radialGradient>
            <linearGradient id="${uid}_finGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${p.light}"/>
                <stop offset="55%" stop-color="${p.fin}"/>
                <stop offset="100%" stop-color="${p.dark}"/>
            </linearGradient>
            <linearGradient id="${uid}_tailGrad" x1="100%" y1="15%" x2="0%" y2="85%">
                <stop offset="0%" stop-color="${p.mid}"/>
                <stop offset="50%" stop-color="${p.light}"/>
                <stop offset="100%" stop-color="${p.dark}"/>
            </linearGradient>
            <linearGradient id="${uid}_glossGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </linearGradient>
            <filter id="${uid}_shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#041527" flood-opacity="0.35"/>
            </filter>
        </defs>
    `;

    let bodyMarkup = '';

    if (t === 'puffer') {
        const pivotX = 148;
        const pivotY = 256;
        const tAttr = animated ? '' : tailTransformAttr(tailAngle, tailScaleX, pivotX, pivotY);

        bodyMarkup = `
            <g filter="url(#${uid}_shadow)">
                <!-- Animated Puffer Tail -->
                <g class="${animated ? 'fish-tail' : ''}" ${animated ? `style="transform-origin: ${pivotX}px ${pivotY}px;"` : tAttr}>
                    <path d="M 152 256 C 118 220, 74 180, 52 198 C 68 232, 70 248, 60 256 C 70 264, 68 280, 52 314 C 74 332, 118 292, 152 256 Z"
                          fill="url(#${uid}_tailGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>
                    <path d="M 134 256 L 72 222 M 132 256 L 78 256 M 134 256 L 72 290"
                          stroke="#ffffff" stroke-opacity="0.32" stroke-width="3.5" stroke-linecap="round"/>
                </g>

                <!-- Cute Puffer Spikes around plump body -->
                <g fill="${p.light}" stroke="#17324d" stroke-width="5" stroke-linejoin="round">
                    <path d="M 220 132 L 236 96 L 260 124 Z"/>
                    <path d="M 294 118 L 320 84 L 336 122 Z"/>
                    <path d="M 366 130 L 398 106 L 398 146 Z"/>
                    <path d="M 176 172 L 154 140 L 200 150 Z"/>
                    <path d="M 154 222 L 122 204 L 148 242 Z"/>
                    <path d="M 154 292 L 122 310 L 148 272 Z"/>
                    <path d="M 176 340 L 154 372 L 200 362 Z"/>
                    <path d="M 224 380 L 236 416 L 264 388 Z"/>
                    <path d="M 296 392 L 322 426 L 338 388 Z"/>
                    <path d="M 368 380 L 402 402 L 400 364 Z"/>
                </g>

                <!-- Dorsal small fin -->
                <path d="M 244 134 C 258 92, 304 90, 316 128 Z" fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5" stroke-linejoin="round"/>

                <!-- Plump 3D Puffer Body -->
                <ellipse cx="304" cy="256" rx="164" ry="136" fill="url(#${uid}_bodyGrad)" stroke="#17324d" stroke-width="6"/>

                <!-- Soft creamy belly -->
                <path d="M 184 316 C 234 378, 376 382, 434 316 C 378 352, 240 352, 184 316 Z" fill="#ffffff" fill-opacity="0.28"/>

                <!-- Subtle 3D Spots -->
                <circle cx="222" cy="212" r="14" fill="${p.dark}" fill-opacity="0.22"/>
                <circle cx="264" cy="186" r="10" fill="${p.dark}" fill-opacity="0.2"/>
                <circle cx="206" cy="264" r="11" fill="${p.dark}" fill-opacity="0.22"/>
                <circle cx="246" cy="300" r="13" fill="${p.dark}" fill-opacity="0.18"/>

                <!-- Top Specular Gloss -->
                <ellipse cx="310" cy="168" rx="86" ry="22" fill="url(#${uid}_glossGrad)" transform="rotate(-4 310 168)"/>

                <!-- Side Fin -->
                <g class="${animated ? 'fish-sidefin' : ''}" ${animated ? 'style="transform-origin: 294px 282px;"' : ''}>
                    <path d="M 294 270 C 260 264, 224 282, 222 308 C 244 322, 286 312, 298 286 Z"
                          fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5" stroke-linejoin="round"/>
                </g>

                <!-- Rosy Cheek -->
                <ellipse cx="352" cy="284" rx="16" ry="10" fill="#ff7ea8" fill-opacity="0.78"/>

                <!-- Cute Pout/Smile -->
                <path d="M 412 284 C 428 294, 444 288, 452 276" fill="none" stroke="#17324d" stroke-width="5.5" stroke-linecap="round"/>

                <!-- Blinking Eye -->
                ${renderEyeMarkup(392, 224, 33, p, p.mid, uid, blinkState, animated)}
            </g>
        `;
    } else if (t === 'angler') {
        const pivotX = 132;
        const pivotY = 266;
        const tAttr = animated ? '' : tailTransformAttr(tailAngle, tailScaleX, pivotX, pivotY);

        bodyMarkup = `
            <g filter="url(#${uid}_shadow)">
                <!-- Animated Deep-Sea Tail -->
                <g class="${animated ? 'fish-tail' : ''}" ${animated ? `style="transform-origin: ${pivotX}px ${pivotY}px;"` : tAttr}>
                    <path d="M 136 276 C 98 232, 54 188, 36 206 C 52 246, 56 264, 46 276 C 56 288, 52 308, 36 346 C 54 364, 98 320, 136 276 Z"
                          fill="url(#${uid}_tailGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>
                    <path d="M 116 276 L 56 232 M 114 276 L 62 276 M 116 276 L 56 320"
                          stroke="#ffffff" stroke-opacity="0.28" stroke-width="3.5" stroke-linecap="round"/>
                </g>

                <!-- Spiky Deep-Sea Dorsal & Belly Fins -->
                <path d="M 178 202 C 194 146, 242 134, 272 162 L 266 196 Z"
                      fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5" stroke-linejoin="round"/>
                <path d="M 192 356 C 208 402, 254 408, 272 372 Z"
                      fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5" stroke-linejoin="round"/>

                <!-- Angler Plump Deep-Sea Body with Prominent Lower Jaw -->
                <path d="M 126 276 C 138 184, 232 158, 326 174 C 396 186, 444 224, 452 268 C 464 294, 466 324, 442 346 C 404 378, 338 390, 266 382 C 186 374, 136 338, 126 276 Z"
                      fill="url(#${uid}_bodyGrad)" stroke="#17324d" stroke-width="6" stroke-linejoin="round"/>

                <!-- Bioluminescent Stalk + Big Glowing Esca Lantern hanging in front -->
                <path d="M 294 172 C 282 88, 356 28, 434 54 C 468 66, 478 104, 474 142"
                      fill="none" stroke="#17324d" stroke-width="11" stroke-linecap="round"/>
                <path d="M 294 172 C 282 88, 356 28, 434 54 C 468 66, 478 104, 474 142"
                      fill="none" stroke="#fef08a" stroke-width="5.5" stroke-linecap="round"/>
                <g class="${animated ? 'fish-lantern-glow' : ''}" ${animated ? 'style="transform-origin: 472px 164px;"' : ''}>
                    <circle cx="472" cy="164" r="40" fill="#fef08a" fill-opacity="0.35"/>
                    <circle cx="472" cy="164" r="27" fill="#fff75e" stroke="#17324d" stroke-width="5"/>
                    <circle cx="464" cy="156" r="9" fill="#ffffff" fill-opacity="0.95"/>
                </g>

                <!-- Gloss Highlight & Belly Shadow -->
                <path d="M 152 318 C 212 374, 352 382, 438 326 C 372 362, 232 362, 152 318 Z" fill="#000000" fill-opacity="0.2"/>
                <ellipse cx="282" cy="204" rx="76" ry="18" fill="url(#${uid}_glossGrad)" transform="rotate(-5 282 204)"/>

                <!-- Side Fin -->
                <g class="${animated ? 'fish-sidefin' : ''}" ${animated ? 'style="transform-origin: 282px 292px;"' : ''}>
                    <path d="M 282 288 C 246 280, 206 298, 202 322 C 226 338, 272 328, 286 302 Z"
                          fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5" stroke-linejoin="round"/>
                </g>

                <!-- Cute Angler Big Grin & Visible Little Teeth -->
                <path d="M 358 328 C 396 348, 438 338, 458 308" fill="none" stroke="#17324d" stroke-width="6" stroke-linecap="round"/>
                <path d="M 378 333 L 385 314 L 395 335 Z M 406 335 L 414 316 L 423 333 Z M 432 328 L 441 310 L 448 321 Z"
                      fill="#ffffff" stroke="#17324d" stroke-width="3" stroke-linejoin="round"/>

                <!-- Cheek Dot -->
                <ellipse cx="338" cy="298" rx="14" ry="9" fill="#ff7ea8" fill-opacity="0.78"/>

                <!-- Blinking Eye -->
                ${renderEyeMarkup(374, 240, 34, p, p.mid, uid, blinkState, animated)}
            </g>
        `;
    } else if (t === 'clown') {
        const pivotX = 140;
        const pivotY = 256;
        const tAttr = animated ? '' : tailTransformAttr(tailAngle, tailScaleX, pivotX, pivotY);
        const bodyClip = `${uid}_clownClip`;

        bodyMarkup = `
            <defs>
                <clipPath id="${bodyClip}">
                    <path d="M 134 256 C 148 164, 252 144, 346 168 C 414 186, 466 226, 474 256 C 466 286, 414 326, 346 344 C 252 368, 148 348, 134 256 Z"/>
                </clipPath>
            </defs>
            <g filter="url(#${uid}_shadow)">
                <!-- Animated Clownfish Rounded Tail -->
                <g class="${animated ? 'fish-tail' : ''}" ${animated ? `style="transform-origin: ${pivotX}px ${pivotY}px;"` : tAttr}>
                    <path d="M 146 256 C 110 212, 56 162, 34 182 C 48 224, 52 246, 44 256 C 52 266, 48 288, 34 330 C 56 350, 110 300, 146 256 Z"
                          fill="url(#${uid}_tailGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>
                    <path d="M 52 192 C 64 234, 64 278, 52 320" fill="none" stroke="#17324d" stroke-width="5" stroke-linecap="round"/>
                </g>

                <!-- Rounded Dorsal & Ventral Fins -->
                <path d="M 186 180 C 204 112, 286 104, 326 148 L 288 184 Z"
                      fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>
                <path d="M 192 330 C 206 384, 258 392, 276 350 Z"
                      fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>

                <!-- Main Body -->
                <path d="M 134 256 C 148 164, 252 144, 346 168 C 414 186, 466 226, 474 256 C 466 286, 414 326, 346 344 C 252 368, 148 348, 134 256 Z"
                      fill="url(#${uid}_bodyGrad)" stroke="#17324d" stroke-width="6" stroke-linejoin="round"/>

                <!-- Iconic White Clownfish Bands Clipped Inside Body -->
                <g clip-path="url(#${bodyClip})">
                    <path d="M 188 140 C 174 214, 174 298, 190 372 L 228 372 C 214 298, 214 214, 226 140 Z"
                          fill="#ffffff" fill-opacity="0.94" stroke="#17324d" stroke-width="5"/>
                    <path d="M 294 140 C 278 214, 278 298, 296 372 L 334 372 C 318 298, 318 214, 332 140 Z"
                          fill="#ffffff" fill-opacity="0.94" stroke="#17324d" stroke-width="5"/>
                </g>

                <!-- Re-stroke body edge cleanly over stripes -->
                <path d="M 134 256 C 148 164, 252 144, 346 168 C 414 186, 466 226, 474 256 C 466 286, 414 326, 346 344 C 252 368, 148 348, 134 256 Z"
                      fill="none" stroke="#17324d" stroke-width="6" stroke-linejoin="round"/>

                <!-- Specular Gloss -->
                <ellipse cx="294" cy="198" rx="92" ry="20" fill="url(#${uid}_glossGrad)" transform="rotate(-4 294 198)"/>

                <!-- Side Fin -->
                <g class="${animated ? 'fish-sidefin' : ''}" ${animated ? 'style="transform-origin: 294px 282px;"' : ''}>
                    <path d="M 304 266 C 268 258, 224 276, 220 302 C 242 320, 292 310, 310 282 Z"
                          fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5" stroke-linejoin="round"/>
                </g>

                <!-- Rosy Cheek & Smile -->
                <ellipse cx="366" cy="276" rx="13" ry="8" fill="#ff7ea8" fill-opacity="0.78"/>
                <path d="M 426 276 C 442 280, 456 272, 466 262" fill="none" stroke="#17324d" stroke-width="5" stroke-linecap="round"/>

                <!-- Blinking Eye -->
                ${renderEyeMarkup(402, 232, 31, p, p.mid, uid, blinkState, animated)}
            </g>
        `;
    } else if (t === 'skeleton') {
        const pivotX = 144;
        const pivotY = 256;
        const tAttr = animated ? '' : tailTransformAttr(tailAngle, tailScaleX, pivotX, pivotY);

        bodyMarkup = `
            <defs>
                <radialGradient id="${uid}_boneGrad" cx="45%" cy="30%" r="70%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="55%" stop-color="#f5ecd7"/>
                    <stop offset="100%" stop-color="#cbbba0"/>
                </radialGradient>
            </defs>
            <g filter="url(#${uid}_shadow)">
                <path d="M 142 256 C 156 164, 254 148, 346 170 C 414 186, 464 226, 472 256 C 464 286, 414 326, 346 342 C 254 364, 156 348, 142 256 Z"
                      fill="${p.mid}" fill-opacity="0.22" stroke="${p.glow}" stroke-opacity="0.7" stroke-width="3.5" stroke-dasharray="10 7"/>
                <g class="${animated ? 'fish-tail' : ''}" ${animated ? `style="transform-origin: ${pivotX}px ${pivotY}px;"` : tAttr}>
                    <path d="M 148 256 C 110 212, 62 162, 40 174 C 60 220, 66 244, 54 256 C 66 268, 60 292, 40 338 C 62 350, 110 300, 148 256 Z"
                          fill="url(#${uid}_boneGrad)" stroke="#7c6f5b" stroke-width="5" stroke-linejoin="round"/>
                </g>
                <path d="M 192 182 C 214 118, 286 108, 326 146 C 306 164, 290 174, 282 184 Z"
                      fill="url(#${uid}_boneGrad)" stroke="#7c6f5b" stroke-width="5" stroke-linejoin="round"/>
                <rect x="136" y="242" width="210" height="28" rx="14" fill="url(#${uid}_boneGrad)" stroke="#7c6f5b" stroke-width="5"/>
                <rect x="180" y="200" width="24" height="112" rx="12" fill="url(#${uid}_boneGrad)" stroke="#7c6f5b" stroke-width="5"/>
                <rect x="232" y="182" width="26" height="148" rx="13" fill="url(#${uid}_boneGrad)" stroke="#7c6f5b" stroke-width="5"/>
                <rect x="284" y="192" width="26" height="128" rx="13" fill="url(#${uid}_boneGrad)" stroke="#7c6f5b" stroke-width="5"/>
                <path d="M 332 178 C 396 178, 464 218, 472 256 C 464 294, 396 334, 332 334 C 318 294, 318 218, 332 178 Z"
                      fill="url(#${uid}_boneGrad)" stroke="#7c6f5b" stroke-width="6" stroke-linejoin="round"/>
                <path d="M 426 284 C 442 284, 456 276, 464 268" fill="none" stroke="#7c6f5b" stroke-width="5" stroke-linecap="round"/>
                ${renderEyeMarkup(404, 236, 28, p, '#e5dcc5', uid, blinkState, animated)}
            </g>
        `;
    } else {
        // Siber Balık (standard)
        const pivotX = 142;
        const pivotY = 256;
        const tAttr = animated ? '' : tailTransformAttr(tailAngle, tailScaleX, pivotX, pivotY);

        bodyMarkup = `
            <g filter="url(#${uid}_shadow)">
                <!-- Animated Sleek Cyber Tail -->
                <g class="${animated ? 'fish-tail' : ''}" ${animated ? `style="transform-origin: ${pivotX}px ${pivotY}px;"` : tAttr}>
                    <path d="M 145 256 C 110 212, 56 155, 34 166 C 52 214, 58 242, 46 256 C 58 270, 52 298, 34 346 C 56 357, 110 300, 145 256 Z"
                          fill="url(#${uid}_tailGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>
                    <path d="M 122 256 L 56 202 M 120 256 L 62 256 M 122 256 L 56 310"
                          stroke="#ffffff" stroke-opacity="0.32" stroke-width="4" stroke-linecap="round"/>
                </g>

                <!-- Dorsal & Pelvic Fins -->
                <path d="M 184 180 C 204 108, 290 96, 332 142 C 314 165, 298 175, 286 184 Z"
                      fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>
                <path d="M 218 164 C 232 132, 266 122, 292 138" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>
                <path d="M 190 330 C 205 385, 258 395, 276 352 C 254 344, 232 336, 190 330 Z"
                      fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5.5" stroke-linejoin="round"/>

                <!-- Main 3D Volumetric Body -->
                <path d="M 134 256 C 148 164, 252 144, 346 168 C 414 186, 466 226, 474 256 C 466 286, 414 326, 346 344 C 252 368, 148 348, 134 256 Z"
                      fill="url(#${uid}_bodyGrad)" stroke="#17324d" stroke-width="6" stroke-linejoin="round"/>

                <!-- Belly shading rim -->
                <path d="M 158 292 C 216 348, 342 350, 446 280 C 378 332, 244 338, 158 292 Z"
                      fill="#000000" fill-opacity="0.16"/>

                <!-- Gloss Specular Highlight -->
                <ellipse cx="294" cy="204" rx="90" ry="20" fill="url(#${uid}_glossGrad)" transform="rotate(-4 294 204)"/>

                <!-- Cyber Scale Arcs & Neon Cyber Antenna/Circuit Accents -->
                <path d="M 210 246 L 266 246 L 284 226 L 318 226" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="322" cy="226" r="6" fill="#00f2ff" stroke="#17324d" stroke-width="2.5"/>
                <path d="M 216 270 L 258 270 L 274 288" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="276" cy="290" r="5" fill="#f3ff00" stroke="#17324d" stroke-width="2"/>
                <path d="M 346 196 C 322 232, 322 280, 346 316" fill="none" stroke="#17324d" stroke-opacity="0.5" stroke-width="6" stroke-linecap="round"/>
                <path d="M 352 200 C 330 234, 330 278, 352 312" fill="none" stroke="#ffffff" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round"/>

                <!-- Side Fin -->
                <g class="${animated ? 'fish-sidefin' : ''}" ${animated ? 'style="transform-origin: 294px 282px;"' : ''}>
                    <path d="M 308 266 C 272 258, 224 274, 218 302 C 242 320, 294 310, 312 282 Z"
                          fill="url(#${uid}_finGrad)" stroke="#17324d" stroke-width="5" stroke-linejoin="round"/>
                </g>

                <!-- Cyber Head Crest -->
                <path d="M 294 162 L 266 116 L 314 148" fill="#00f2ff" stroke="#17324d" stroke-width="4.5" stroke-linejoin="round"/>
                <!-- Friendly Smile -->
                <path d="M 432 276 C 446 276, 458 270, 466 262" fill="none" stroke="#17324d" stroke-width="5" stroke-linecap="round"/>

                <!-- Blinking Eye -->
                ${renderEyeMarkup(404, 234, 31, p, p.mid, uid, blinkState, animated)}
            </g>
        `;
    }

    const animClass = animated ? 'fish-svg-animated' : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 512 512" class="${animClass} ${className}" aria-hidden="true">${commonDefs}${bodyMarkup}</svg>`;
}
