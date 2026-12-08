type Theme = 'obsidian' | 'ivory' | 'sepia';

const THEME_KEY = 'rxx-theme';
const THEME_COLORS: Record<Theme, string> = {
  obsidian: '#08090b',
  ivory: '#f1eee7',
  sepia: '#e8dfcf',
};

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'ivory' || stored === 'sepia' || stored === 'obsidian') {
      return stored;
    }
  } catch (_) {}
  return 'obsidian';
}

function syncThemeUI(theme: Theme) {
  document.querySelectorAll<HTMLElement>('[data-theme-option]').forEach((el) => {
    const active = el.dataset.themeOption === theme;
    if (el.getAttribute('role') === 'menuitemradio') {
      el.setAttribute('aria-checked', String(active));
    } else {
      el.setAttribute('aria-pressed', String(active));
    }
  });
}

function applyTheme(theme: Theme) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (_) {}
  document
    .querySelector('meta[data-theme-color]')
    ?.setAttribute('content', THEME_COLORS[theme]);
  syncThemeUI(theme);
}

function setTheme(theme: Theme, origin?: { x: number; y: number }) {
  const startViewTransition = (
    document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
      };
    }
  ).startViewTransition;

  if (reduceMotion || typeof startViewTransition !== 'function') {
    applyTheme(theme);
    return;
  }

  const transition = startViewTransition.call(document, () => applyTheme(theme));
  transition.ready
    .then(() => {
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 620,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {});
}

syncThemeUI(readTheme());

/* ── Theme popover ─────────────────────────────────────── */

const themeWrap = document.querySelector<HTMLElement>('[data-theme-wrap]');
const themeTrigger = document.querySelector<HTMLButtonElement>('[data-theme-trigger]');
const themePopover = document.querySelector<HTMLElement>('[data-theme-popover]');

function closeThemePopover() {
  if (!themePopover || !themeTrigger) return;
  themePopover.hidden = true;
  themeTrigger.setAttribute('aria-expanded', 'false');
}

function openThemePopover() {
  if (!themePopover || !themeTrigger) return;
  themePopover.hidden = false;
  themeTrigger.setAttribute('aria-expanded', 'true');
  themePopover.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
}

themeTrigger?.addEventListener('click', (event) => {
  event.stopPropagation();
  if (themePopover?.hidden) {
    closeReadingPopover();
    openThemePopover();
  } else closeThemePopover();
});

document.addEventListener('click', (event) => {
  if (!themeWrap || !themePopover || themePopover.hidden) return;
  if (!themeWrap.contains(event.target as Node)) closeThemePopover();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeThemePopover();
});

document.querySelectorAll<HTMLElement>('[data-theme-option]').forEach((option) => {
  option.addEventListener('click', (event) => {
    const theme = option.dataset.themeOption as Theme | undefined;
    if (!theme) return;

    // Keyboard activation reports clientX/Y as 0; use the button centre instead.
    let origin = { x: event.clientX, y: event.clientY };
    if (event.detail === 0) {
      const rect = option.getBoundingClientRect();
      origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    setTheme(theme, origin);
    closeThemePopover();
  });
});

/* ── Reading style ─────────────────────────────────────── */

type ReadingStyle = 'standard' | 'book' | 'compact' | 'focus';

const READING_KEY = 'rxx-reading';
const READING_SCALE_KEY = 'rxx-reading-scale';
const READING_STYLES: ReadingStyle[] = ['standard', 'book', 'compact', 'focus'];
const SCALE_STEPS = [0.9, 1, 1.1, 1.2, 1.3];

const readingWrap = document.querySelector<HTMLElement>('[data-reading-wrap]');
const readingTrigger = document.querySelector<HTMLButtonElement>('[data-reading-trigger]');
const readingPopover = document.querySelector<HTMLElement>('[data-reading-popover]');
const readingOptions = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-reading-option]')
);
const scaleValue = document.querySelector<HTMLElement>('[data-reading-scale-value]');
const scaleDown = document.querySelector<HTMLButtonElement>('[data-reading-scale-down]');
const scaleUp = document.querySelector<HTMLButtonElement>('[data-reading-scale-up]');
const scaleReset = document.querySelector<HTMLButtonElement>('[data-reading-reset]');

function readReading(): ReadingStyle {
  const current = root.dataset.reading as ReadingStyle | undefined;
  if (current && READING_STYLES.includes(current)) return current;
  return 'standard';
}

function readScale(): number {
  try {
    const raw = Number(localStorage.getItem(READING_SCALE_KEY));
    return SCALE_STEPS.includes(raw) ? raw : 1;
  } catch (_) {
    return 1;
  }
}

let readingScale = readScale();

function syncReadingUI(style: ReadingStyle) {
  readingOptions.forEach((option) => {
    option.setAttribute(
      'aria-checked',
      String(option.dataset.readingOption === style)
    );
  });
}

function syncScaleUI() {
  if (scaleValue) scaleValue.textContent = `${Math.round(readingScale * 100)}%`;
  if (scaleDown) scaleDown.disabled = readingScale <= SCALE_STEPS[0];
  if (scaleUp) scaleUp.disabled = readingScale >= SCALE_STEPS[SCALE_STEPS.length - 1];
}

function applyReading(style: ReadingStyle) {
  root.dataset.reading = style;
  try {
    localStorage.setItem(READING_KEY, style);
  } catch (_) {}
  syncReadingUI(style);
}

function applyScale(value: number) {
  const index = Math.max(
    0,
    Math.min(SCALE_STEPS.length - 1, SCALE_STEPS.indexOf(value))
  );
  readingScale = SCALE_STEPS[index];
  root.style.setProperty('--reading-scale', String(readingScale));
  try {
    localStorage.setItem(READING_SCALE_KEY, String(readingScale));
  } catch (_) {}
  syncScaleUI();
}

syncReadingUI(readReading());
syncScaleUI();

function closeReadingPopover() {
  if (!readingPopover || !readingTrigger) return;
  readingPopover.hidden = true;
  readingTrigger.setAttribute('aria-expanded', 'false');
}

function openReadingPopover() {
  if (!readingPopover || !readingTrigger) return;
  readingPopover.hidden = false;
  readingTrigger.setAttribute('aria-expanded', 'true');
  const checked = readingOptions.find(
    (option) => option.getAttribute('aria-checked') === 'true'
  );
  (checked ?? readingOptions[0])?.focus({ preventScroll: true });
}

readingTrigger?.addEventListener('click', (event) => {
  event.stopPropagation();
  if (readingPopover?.hidden) {
    closeThemePopover();
    openReadingPopover();
  } else closeReadingPopover();
});

document.addEventListener('click', (event) => {
  if (!readingWrap || !readingPopover || readingPopover.hidden) return;
  if (!readingWrap.contains(event.target as Node)) closeReadingPopover();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeReadingPopover();
});

readingOptions.forEach((option, index) => {
  option.addEventListener('click', () => {
    const style = option.dataset.readingOption as ReadingStyle | undefined;
    if (!style || !READING_STYLES.includes(style)) return;
    applyReading(style);
  });

  option.addEventListener('keydown', (event) => {
    if (
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowUp' &&
      event.key !== 'ArrowLeft'
    ) {
      return;
    }
    event.preventDefault();
    const direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
    const target =
      readingOptions[(index + direction + readingOptions.length) % readingOptions.length];
    target.focus();
    target.click();
  });
});

function stepScale(direction: number) {
  const next = SCALE_STEPS.indexOf(readingScale) + direction;
  const clamped = Math.max(0, Math.min(SCALE_STEPS.length - 1, next));
  applyScale(SCALE_STEPS[clamped]);
}

scaleDown?.addEventListener('click', () => stepScale(-1));
scaleUp?.addEventListener('click', () => stepScale(1));
scaleReset?.addEventListener('click', () => applyScale(1));

/* ── Header state & scroll progress ────────────────────── */

const header = document.querySelector<HTMLElement>('[data-header]');
const progress = document.querySelector<HTMLElement>('[data-scroll-progress]');
const tocLinks = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]')
);
const tocHeadings = Array.from(
  document.querySelectorAll<HTMLElement>('.note-prose h2[id], .note-prose h3[id]')
);
let scrollQueued = false;

function updateToc() {
  if (!tocLinks.length || !tocHeadings.length) return;

  let activeId = '';
  for (const heading of tocHeadings) {
    if (heading.getBoundingClientRect().top <= 150) activeId = heading.id;
    else break;
  }

  tocLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
  });
}

function onScroll() {
  scrollQueued = false;
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 14);

  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(y / max, 1) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }

  updateToc();
}

function queueScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(onScroll);
}

window.addEventListener('scroll', queueScroll, { passive: true });
window.addEventListener('resize', queueScroll, { passive: true });
onScroll();

/* ── Mobile menu ───────────────────────────────────────── */

const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const menuOpen = document.querySelector<HTMLButtonElement>('[data-menu-open]');
let lastFocused: HTMLElement | null = null;

function focusableInMenu(): HTMLElement[] {
  if (!menu) return [];
  return Array.from(
    menu.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function openMenu() {
  if (!menu || !menuOpen) return;
  lastFocused = document.activeElement as HTMLElement;
  menu.classList.add('is-open');
  menu.setAttribute('aria-hidden', 'false');
  menuOpen.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
  window.setTimeout(() => focusableInMenu()[0]?.focus({ preventScroll: true }), 60);
}

function closeMenu() {
  if (!menu || !menuOpen) return;
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  menuOpen.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
  lastFocused?.focus({ preventScroll: true });
}

menuOpen?.addEventListener('click', () => {
  if (menu?.classList.contains('is-open')) closeMenu();
  else openMenu();
});

menu?.querySelectorAll('[data-menu-link]').forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});

document.addEventListener('keydown', (event) => {
  if (!menu?.classList.contains('is-open')) return;

  if (event.key === 'Escape') {
    closeMenu();
    return;
  }

  if (event.key !== 'Tab') return;
  const items = focusableInMenu();
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;

  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ── Reveal on scroll ──────────────────────────────────── */

const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');

if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

/* ── Specular highlight & card tilt ────────────────────── */

let tiltFrame = 0;

if (finePointer && !reduceMotion) {
  document.querySelectorAll<HTMLElement>('[data-specular]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const reset = () => {
      cancelAnimationFrame(tiltFrame);
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '8%');
    };

    card.addEventListener('pointermove', (event) => {
      cancelAnimationFrame(tiltFrame);
      tiltFrame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--rx', `${(-py * 4).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
        card.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
        card.style.setProperty('--my', `${(py + 0.5) * 100}%`);
      });
    });

    card.addEventListener('pointerleave', reset);
  });

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
    });
  });

  const hero = document.querySelector<HTMLElement>('.hero');
  const glow = document.querySelector<HTMLElement>('.hero-glow');
  if (hero && glow) {
    let glowFrame = 0;
    hero.addEventListener('pointermove', (event) => {
      cancelAnimationFrame(glowFrame);
      glowFrame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        glow.style.left = `${event.clientX - rect.left}px`;
        glow.style.top = `${event.clientY - rect.top}px`;
      });
    });
  }
}

/* ── Live clock (Asia/Shanghai) ────────────────────────── */

const clock = document.querySelector<HTMLElement>('[data-clock]');
if (clock) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const tick = () => {
    clock.textContent = `${formatter.format(new Date())} CST`;
  };
  tick();
  window.setInterval(tick, 1000);
}

/* ── Back to top ───────────────────────────────────────── */

document.querySelectorAll<HTMLElement>('[data-back-to-top]').forEach((button) => {
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});

/* ── Chapter accordion ─────────────────────────────────── */

const chapterDetails = Array.from(
  document.querySelectorAll<HTMLDetailsElement>('[data-chapter]')
);
const expandAll = document.querySelector<HTMLButtonElement>('[data-expand-all]');

function syncExpandAll() {
  if (!expandAll || !chapterDetails.length) return;
  const allOpen = chapterDetails.every((item) => item.open);
  expandAll.textContent = allOpen ? '全部收起' : '全部展开';
  expandAll.setAttribute('aria-expanded', String(allOpen));
}

expandAll?.addEventListener('click', () => {
  const allOpen = chapterDetails.every((item) => item.open);
  chapterDetails.forEach((item) => {
    item.open = !allOpen;
  });
  syncExpandAll();
});

chapterDetails.forEach((item) => item.addEventListener('toggle', syncExpandAll));
syncExpandAll();

function openHashChapter() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
}

openHashChapter();
window.addEventListener('hashchange', openHashChapter);

/* ── Heading anchors ───────────────────────────────────── */

document
  .querySelectorAll<HTMLElement>('.note-prose h2[id], .note-prose h3[id], .note-prose h4[id]')
  .forEach((heading) => {
    const anchor = document.createElement('a');
    anchor.className = 'heading-anchor';
    anchor.href = `#${heading.id}`;
    anchor.setAttribute('aria-label', '链接到本节');
    anchor.textContent = '#';
    heading.append(anchor);
  });

/* ── Code blocks: copy button ──────────────────────────── */

async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch (_) {}

  try {
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = (
      document as unknown as { execCommand: (commandId: string) => boolean }
    ).execCommand('copy');
    field.remove();
    return ok;
  } catch (_) {
    return false;
  }
}

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const block = button.closest('.code-block');
    const code = block?.querySelector('pre code');
    if (!code) return;

    const ok = await copyText(code.textContent ?? '');
    const original = button.textContent ?? '复制';
    button.textContent = ok ? '已复制' : '复制失败';
    button.classList.toggle('is-copied', ok);
    button.classList.toggle('is-failed', !ok);

    window.setTimeout(() => {
      button.textContent = original;
      button.classList.remove('is-copied', 'is-failed');
    }, 1600);
  });
});
