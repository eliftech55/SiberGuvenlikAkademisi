const SETTINGS_KEY = 'caq_accessibility_settings_v1';

const DEFAULT_SETTINGS = {
    lang: 'tr',
    highContrast: false,
    fontScale: 'normal', // 'normal' | 'large' | 'xlarge'
    lowGraphics: false,
    teamMode: false,
    teamName: 'Siber Takım',
    player1Name: '1. Oyuncu',
    player2Name: '2. Oyuncu',
    activeTurn: 1,
    teamScores: {
        p1: 0,
        p2: 0,
        p1Correct: 0,
        p2Correct: 0
    }
};

class SettingsService {
    constructor() {
        this.settings = this.load();
    }

    load() {
        try {
            const raw = localStorage.getItem(SETTINGS_KEY);
            if (!raw) return { ...DEFAULT_SETTINGS, teamScores: { ...DEFAULT_SETTINGS.teamScores } };
            const parsed = JSON.parse(raw);
            return {
                ...DEFAULT_SETTINGS,
                ...parsed,
                // Pair / Team mode always starts inactive (passive) until explicitly enabled
                teamMode: false,
                teamScores: {
                    ...DEFAULT_SETTINGS.teamScores,
                    ...(parsed.teamScores || {})
                }
            };
        } catch {
            return { ...DEFAULT_SETTINGS, teamScores: { ...DEFAULT_SETTINGS.teamScores } };
        }
    }

    save() {
        try {
            localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
        } catch (err) {
            console.warn('Settings save error:', err);
        }
    }

    get() {
        return this.settings;
    }

    getLang() {
        return this.settings.lang === 'en' ? 'en' : 'tr';
    }

    isLowGraphics() {
        return Boolean(this.settings.lowGraphics);
    }

    isHighContrast() {
        return Boolean(this.settings.highContrast);
    }

    isTeamMode() {
        return Boolean(this.settings.teamMode);
    }

    update(patch = {}) {
        this.settings = {
            ...this.settings,
            ...patch,
            teamScores: {
                ...this.settings.teamScores,
                ...(patch.teamScores || {})
            }
        };
        this.save();
        this.applyToDOM();
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('caq-settings-changed', { detail: this.get() }));
        }
        return this.settings;
    }

    setLang(lang) {
        const next = lang === 'en' ? 'en' : 'tr';
        return this.update({ lang: next });
    }

    toggleLang() {
        return this.setLang(this.getLang() === 'tr' ? 'en' : 'tr');
    }

    setTeamNames({ teamName, player1Name, player2Name } = {}) {
        return this.update({
            teamName: (teamName || '').trim() || (this.getLang() === 'en' ? 'Cyber Team' : 'Siber Takım'),
            player1Name: (player1Name || '').trim() || (this.getLang() === 'en' ? 'Player 1' : '1. Oyuncu'),
            player2Name: (player2Name || '').trim() || (this.getLang() === 'en' ? 'Player 2' : '2. Oyuncu')
        });
    }

    getActivePlayerName() {
        if (!this.settings.teamMode) return '';
        return this.settings.activeTurn === 2
            ? (this.settings.player2Name || '2. Oyuncu')
            : (this.settings.player1Name || '1. Oyuncu');
    }

    recordTeamContribution(points = 0, isCorrect = false) {
        if (!this.settings.teamMode) return;
        const turn = this.settings.activeTurn === 2 ? 2 : 1;
        const scores = { ...this.settings.teamScores };
        if (turn === 1) {
            scores.p1 = Math.max(0, (scores.p1 || 0) + points);
            if (isCorrect) scores.p1Correct = (scores.p1Correct || 0) + 1;
        } else {
            scores.p2 = Math.max(0, (scores.p2 || 0) + points);
            if (isCorrect) scores.p2Correct = (scores.p2Correct || 0) + 1;
        }
        this.settings.teamScores = scores;
        this.save();
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('caq-team-updated', { detail: this.get() }));
        }
    }

    switchTurn(forceTurn = null) {
        if (!this.settings.teamMode) return 1;
        const nextTurn = forceTurn === 1 || forceTurn === 2
            ? forceTurn
            : (this.settings.activeTurn === 1 ? 2 : 1);
        this.settings.activeTurn = nextTurn;
        this.save();
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('caq-team-updated', { detail: this.get() }));
        }
        return nextTurn;
    }

    resetTeamScores() {
        return this.update({
            activeTurn: 1,
            teamScores: { p1: 0, p2: 0, p1Correct: 0, p2Correct: 0 }
        });
    }

    applyToDOM() {
        if (typeof document === 'undefined') return;
        const html = document.documentElement;
        const body = document.body;
        html.lang = this.getLang();
        html.setAttribute('data-font-scale', this.settings.fontScale || 'normal');
        if (body) {
            body.classList.toggle('a11y-high-contrast', Boolean(this.settings.highContrast));
            body.classList.toggle('a11y-low-graphics', Boolean(this.settings.lowGraphics));
            body.classList.toggle('team-mode-active', Boolean(this.settings.teamMode));
        }
    }

    announce(text) {
        if (typeof document === 'undefined' || !text) return;
        const region = document.getElementById('a11y-live-region');
        if (!region) return;
        region.textContent = '';
        window.setTimeout(() => {
            region.textContent = String(text);
        }, 30);
    }
}

export const settingsService = new SettingsService();
