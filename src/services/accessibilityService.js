import { GLOSSARY_TERMS, findGlossaryTerm } from '../config/glossaryData.js';
import { settingsService } from './settingsService.js';
import { earButtonHTML } from './speechService.js';

const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
].join(', ');

class AccessibilityService {
    constructor() {
        this.initialized = false;
        this.activeModal = null;
        this.returnFocusEl = null;
        this.onEscapeCallback = null;
        this.tooltipEl = null;
        this.activeTermBtn = null;
        this.hideTooltipTimer = null;
    }

    init() {
        if (this.initialized || typeof document === 'undefined') return;
        this.initialized = true;

        this.ensureTooltipElement();

        // Global keyboard handler: Tab trap inside active modal & Escape to dismiss modal/tooltip
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.tooltipEl && this.tooltipEl.style.display === 'block') {
                    this.hideGlossaryTooltip();
                    return;
                }
                if (this.activeModal && this.isModalVisible(this.activeModal)) {
                    e.preventDefault();
                    this.closeActiveModal();
                }
                return;
            }

            if (e.key === 'Tab' && this.activeModal && this.isModalVisible(this.activeModal)) {
                this.trapTabKey(e, this.activeModal);
            }
        }, true);

        // Accessible hover & keyboard focus triggers for .glossary-term
        document.addEventListener('mouseenter', (e) => {
            const btn = e.target?.closest?.('.glossary-term');
            if (btn) this.showGlossaryTooltip(btn);
        }, true);

        document.addEventListener('mouseleave', (e) => {
            const btn = e.target?.closest?.('.glossary-term');
            if (btn) this.scheduleHideGlossaryTooltip();
        }, true);

        document.addEventListener('focusin', (e) => {
            const btn = e.target?.closest?.('.glossary-term');
            if (btn) this.showGlossaryTooltip(btn);
        });

        document.addEventListener('focusout', (e) => {
            const btn = e.target?.closest?.('.glossary-term');
            if (btn) this.scheduleHideGlossaryTooltip();
        });

        document.addEventListener('click', (e) => {
            const btn = e.target?.closest?.('.glossary-term');
            if (btn) {
                e.preventDefault();
                e.stopPropagation();
                this.showGlossaryTooltip(btn);
            } else if (this.tooltipEl && !this.tooltipEl.contains(e.target)) {
                this.hideGlossaryTooltip();
            }
        });
    }

    isModalVisible(el) {
        if (!el || !el.isConnected) return false;
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden';
    }

    getFocusableElements(container) {
        return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR))
            .filter((el) => el.offsetParent !== null || window.getComputedStyle(el).position === 'fixed');
    }

    trapTabKey(event, container) {
        const focusables = this.getFocusableElements(container);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
            if (document.activeElement === first || !container.contains(document.activeElement)) {
                event.preventDefault();
                last.focus();
            }
        } else if (document.activeElement === last || !container.contains(document.activeElement)) {
            event.preventDefault();
            first.focus();
        }
    }

    openModal(modalEl, onEscape = null) {
        if (!modalEl) return;
        this.returnFocusEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        this.activeModal = modalEl;
        this.onEscapeCallback = onEscape;

        window.setTimeout(() => {
            const focusables = this.getFocusableElements(modalEl);
            if (focusables.length > 0) {
                focusables[0].focus();
            } else {
                modalEl.setAttribute('tabindex', '-1');
                modalEl.focus();
            }
        }, 20);
    }

    closeModal(modalEl = null) {
        const target = modalEl || this.activeModal;
        if (this.activeModal === target) {
            this.activeModal = null;
            this.onEscapeCallback = null;
        }
        if (this.returnFocusEl && this.returnFocusEl.isConnected) {
            try {
                this.returnFocusEl.focus();
            } catch {}
        }
        this.returnFocusEl = null;
    }

    closeActiveModal() {
        if (typeof this.onEscapeCallback === 'function') {
            this.onEscapeCallback();
            return;
        }
        if (!this.activeModal) return;
        const closeBtn = this.activeModal.querySelector('.close-modal, .close-profile-modal, .close-teacher-guide, .a11y-modal-close, .close-btn-footer');
        if (closeBtn) {
            closeBtn.click();
        } else {
            this.activeModal.style.display = 'none';
            this.closeModal(this.activeModal);
        }
    }

    ensureTooltipElement() {
        if (this.tooltipEl || typeof document === 'undefined') return;
        const tip = document.createElement('div');
        tip.id = 'glossary-floating-tooltip';
        tip.className = 'glossary-floating-tooltip';
        tip.setAttribute('role', 'tooltip');
        tip.style.display = 'none';
        tip.addEventListener('mouseenter', () => {
            if (this.hideTooltipTimer) {
                clearTimeout(this.hideTooltipTimer);
                this.hideTooltipTimer = null;
            }
        });
        tip.addEventListener('mouseleave', () => this.scheduleHideGlossaryTooltip());
        document.body.appendChild(tip);
        this.tooltipEl = tip;
    }

    showGlossaryTooltip(termBtn) {
        this.ensureTooltipElement();
        if (this.hideTooltipTimer) {
            clearTimeout(this.hideTooltipTimer);
            this.hideTooltipTimer = null;
        }

        const termId = termBtn.getAttribute('data-term-id');
        const entry = findGlossaryTerm(termId) || findGlossaryTerm(termBtn.textContent);
        if (!entry) return;

        const lang = settingsService.getLang();
        const title = lang === 'en' ? entry.termEn : entry.termTr;
        const simple = lang === 'en' ? (entry.simpleEn || entry.defEn) : (entry.simpleTr || entry.defTr);
        const def = lang === 'en' ? entry.defEn : entry.defTr;
        const example = lang === 'en' ? entry.exampleEn : entry.exampleTr;
        const tip = lang === 'en' ? (entry.tipEn || '') : (entry.tipTr || '');
        const category = lang === 'en' ? entry.categoryEn : entry.categoryTr;

        this.activeTermBtn = termBtn;
        termBtn.setAttribute('aria-describedby', 'glossary-floating-tooltip');

        this.tooltipEl.innerHTML = `
            <div class="glossary-tip-head">
                <span class="glossary-tip-cat">${entry.icon || '📘'} ${category}</span>
                ${earButtonHTML(`${title}. ${simple}. ${def}. ${tip}`, { title: lang === 'en' ? 'Listen to definition' : 'Tanımı sesli dinle' })}
            </div>
            <div class="glossary-tip-title">${title}</div>
            <div class="glossary-tip-simple"><b>${lang === 'en' ? 'In short:' : 'Kısaca:'}</b> ${simple}</div>
            <p class="glossary-tip-def">${def}</p>
            <div class="glossary-tip-ex"><b>${lang === 'en' ? 'Example:' : 'Örnek:'}</b> ${example}</div>
            ${tip ? `<div class="glossary-tip-tip">💡 ${tip}</div>` : ''}
        `;
        this.tooltipEl.style.display = 'block';

        const rect = termBtn.getBoundingClientRect();
        const tipRect = this.tooltipEl.getBoundingClientRect();
        const left = Math.min(window.innerWidth - tipRect.width - 14, Math.max(14, rect.left + rect.width / 2 - tipRect.width / 2));
        const fitsAbove = rect.top - tipRect.height - 12 > 10;
        const top = fitsAbove ? rect.top - tipRect.height - 10 : Math.min(window.innerHeight - tipRect.height - 12, rect.bottom + 10);

        this.tooltipEl.style.left = `${left}px`;
        this.tooltipEl.style.top = `${top}px`;
        settingsService.announce(`${title}: ${def}`);
    }

    scheduleHideGlossaryTooltip() {
        if (this.hideTooltipTimer) clearTimeout(this.hideTooltipTimer);
        this.hideTooltipTimer = window.setTimeout(() => {
            if (this.tooltipEl && !this.tooltipEl.matches(':hover') && !this.tooltipEl.contains(document.activeElement)) {
                this.hideGlossaryTooltip();
            }
        }, 220);
    }

    hideGlossaryTooltip() {
        if (this.hideTooltipTimer) {
            clearTimeout(this.hideTooltipTimer);
            this.hideTooltipTimer = null;
        }
        if (this.activeTermBtn) {
            this.activeTermBtn.removeAttribute('aria-describedby');
            this.activeTermBtn = null;
        }
        if (this.tooltipEl) {
            this.tooltipEl.style.display = 'none';
        }
    }

    renderGlossaryCardsHTML(query = '', categoryKey = 'all') {
        const lang = settingsService.getLang();
        const q = (query || '').trim().toLowerCase();
        const filtered = GLOSSARY_TERMS.filter((item) => {
            if (categoryKey && categoryKey !== 'all' && item.catKey !== categoryKey) return false;
            if (!q) return true;
            return (
                item.termTr.toLowerCase().includes(q) ||
                item.termEn.toLowerCase().includes(q) ||
                (item.simpleTr || '').toLowerCase().includes(q) ||
                (item.simpleEn || '').toLowerCase().includes(q) ||
                item.defTr.toLowerCase().includes(q) ||
                item.defEn.toLowerCase().includes(q) ||
                item.exampleTr.toLowerCase().includes(q) ||
                item.exampleEn.toLowerCase().includes(q) ||
                item.categoryTr.toLowerCase().includes(q) ||
                item.categoryEn.toLowerCase().includes(q)
            );
        });

        if (filtered.length === 0) {
            return `<div class="glossary-empty">${lang === 'en' ? 'No matching term found.' : 'Aramanızla eşleşen terim bulunamadı.'}</div>`;
        }

        return filtered.map((item) => {
            const term = lang === 'en' ? item.termEn : item.termTr;
            const simple = lang === 'en' ? (item.simpleEn || item.defEn) : (item.simpleTr || item.defTr);
            const def = lang === 'en' ? item.defEn : item.defTr;
            const ex = lang === 'en' ? item.exampleEn : item.exampleTr;
            const tip = lang === 'en' ? (item.tipEn || '') : (item.tipTr || '');
            const cat = lang === 'en' ? item.categoryEn : item.categoryTr;
            const ttsFull = `${term}. ${simple}. ${def}. ${ex}. ${tip}`;
            return `
                <article class="glossary-card" tabindex="0">
                    <div class="glossary-card-head">
                        <span class="glossary-tip-cat">${item.icon || '📘'} ${cat}</span>
                        ${earButtonHTML(ttsFull, { title: lang === 'en' ? 'Listen to term' : 'Terimi sesli dinle' })}
                    </div>
                    <h4>${item.icon || ''} ${term}</h4>
                    <div class="glossary-simple-pill">
                        <span>🌟 <b>${lang === 'en' ? 'Kid-Friendly Summary:' : 'Basitçe Ne Demek?'}</b> ${simple}</span>
                    </div>
                    <p>${def}</p>
                    <div class="glossary-example-box"><b>${lang === 'en' ? 'Real-Life Example:' : 'Günlük Örnek:'}</b> ${ex}</div>
                    ${tip ? `<div class="glossary-tip-banner">🐠 <b>${lang === 'en' ? 'CyberFish Tip:' : 'SiberBalık İpucu:'}</b> ${tip}</div>` : ''}
                </article>
            `;
        }).join('');
    }
}

export const accessibilityService = new AccessibilityService();
