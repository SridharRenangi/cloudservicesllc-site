function readTheme() {
    try {
        return localStorage.getItem('theme') || 'dark';
    } catch {
        return 'dark';
    }
}

function applyTheme(theme) {
    const dark = theme === 'dark';
    document.body.classList.toggle('dark', dark);
    document.getElementById('modeToggle')?.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

document.addEventListener('DOMContentLoaded', () => {
    applyTheme(readTheme());
    document.getElementById('modeToggle')?.addEventListener('click', () => {
        const theme = document.body.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(theme);
        try {
            localStorage.setItem('theme', theme);
        } catch {
            // The current page still switches themes when storage is unavailable.
        }
    });

    const menuButton = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');
    if (menuButton && nav) {
        const setMenu = (open) => {
            nav.classList.toggle('active', open);
            menuButton.setAttribute('aria-expanded', String(open));
            menuButton.textContent = open ? '✕' : '☰';
        };

        menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('active')));
        nav.addEventListener('click', (event) => {
            if (event.target.closest('a')) setMenu(false);
        });
        document.addEventListener('click', (event) => {
            if (!event.target.closest('.nav-container')) setMenu(false);
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && nav.classList.contains('active')) {
                setMenu(false);
                menuButton.focus();
            }
        });
        matchMedia('(min-width: 961px)').addEventListener('change', () => setMenu(false));
    }

    const visual = document.querySelector('.hero-visual');
    if (!visual) return;

    const motion = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    const resetTilt = () => {
        visual.style.removeProperty('--pitch');
        visual.style.removeProperty('--turn');
    };
    visual.addEventListener('pointermove', (event) => {
        if (!motion.matches || event.pointerType !== 'mouse') return;
        const bounds = visual.getBoundingClientRect();
        visual.style.setProperty('--pitch', `${((event.clientY - bounds.top) / bounds.height - 0.5) * -16}deg`);
        visual.style.setProperty('--turn', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 20}deg`);
    });
    visual.addEventListener('pointerleave', resetTilt);
    motion.addEventListener('change', resetTilt);
});

window.addEventListener('storage', (event) => {
    if (event.key === 'theme' || event.key === null) applyTheme(readTheme());
});
