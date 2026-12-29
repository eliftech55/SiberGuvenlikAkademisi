import { settingsService } from './settingsService.js';

class SpeechService {
    constructor() {
        this.initialized = false;
        this.activeButton = null;
        this.currentUtterance = null;
    }

    init() {
        if (this.initialized || typeof document === 'undefined') return;
        this.initialized = true;

        document.addEventListener('click', (e) => {
            const btn = e.target?.closest?.('.tts-ear-btn');
            if (!btn) return;

            e.preventDefault();
            e.stopPropagation();

            let text = btn.getAttribute('data-tts') || '';
            const targetSelector = btn.getAttribute('data-tts-target');
            if (!text && targetSelector) {
                const targetEl = document.querySelector(targetSelector);
                if (targetEl) {
                    text = targetEl.innerText || targetEl.textContent || '';
                }
            }

            if (text.trim()) {
                this.toggle(text, btn);
            }
        }, true);
    }

    isSupported() {
        return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
    }

    pickVoiceForLang(langCode) {
        if (!this.isSupported()) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        const short = langCode.slice(0, 2).toLowerCase();
        return (
            voices.find(v => v.lang && v.lang.toLowerCase() === langCode.toLowerCase()) ||
            voices.find(v => v.lang && v.lang.toLowerCase().startsWith(short)) ||
            null
        );
    }

    getLanguageForText(text) {
        if (/[çğıöşüÇĞİÖŞÜ]/.test(text)) return 'tr-TR';
        return settingsService.getLang() === 'en' ? 'en-US' : 'tr-TR';
    }

    cleanText(raw) {
        return String(raw || '')
            .replace(/<[^>]*>/g, ' ')
            .replace(/[📧🔐🌐🎣🗝️🕵️🛡️⚙️🔊🔇❓🏠🏅📜🏆🎨✨🔒🌟⚡💎🎓🐠💡❌✅⚠️👂🦠📬✉️]+/gu, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    stop() {
        if (this.activeButton) {
            this.activeButton.classList.remove('speaking');
            this.activeButton = null;
        }
        this.currentUtterance = null;
        if (this.isSupported()) {
            try {
                window.speechSynthesis.cancel();
            } catch (err) {
                console.warn('Speech cancel error:', err);
            }
        }
    }

    speak(rawText, buttonEl = null) {
        const text = this.cleanText(rawText);
        if (!text) return false;

        if (!this.isSupported()) {
            console.warn('Tarayıcı sesli okuma (Web Speech API) desteklemiyor.');
            return false;
        }

        this.stop();

        const langCode = this.getLanguageForText(text);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;
        utterance.rate = 0.92;
        utterance.pitch = 1.0;

        const voice = this.pickVoiceForLang(langCode);
        if (voice) {
            utterance.voice = voice;
        }

        this.currentUtterance = utterance;
        if (buttonEl) {
            this.activeButton = buttonEl;
            buttonEl.classList.add('speaking');
        }

        const clearActive = () => {
            if (this.currentUtterance === utterance) {
                if (this.activeButton) {
                    this.activeButton.classList.remove('speaking');
                    this.activeButton = null;
                }
                this.currentUtterance = null;
            }
        };

        utterance.onend = clearActive;
        utterance.onerror = clearActive;

        try {
            window.speechSynthesis.speak(utterance);
            return true;
        } catch (err) {
            console.warn('Speech speak error:', err);
            clearActive();
            return false;
        }
    }

    toggle(rawText, buttonEl = null) {
        if (buttonEl && this.activeButton === buttonEl && this.isSupported() && window.speechSynthesis.speaking) {
            this.stop();
            return false;
        }
        return this.speak(rawText, buttonEl);
    }
}

export function escapeAttr(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

export function earButtonHTML(text, { targetSelector = '', title = 'Metni sesli dinle', extraClass = '' } = {}) {
    const attrs = targetSelector
        ? `data-tts-target="${escapeAttr(targetSelector)}"`
        : `data-tts="${escapeAttr(text)}"`;
    return `<button type="button" class="tts-ear-btn ${extraClass}" ${attrs} title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}">👂</button>`;
}

export const speechService = new SpeechService();
