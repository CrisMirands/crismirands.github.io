// Content below the fold fades in on scroll. It is only hidden once this script runs,
// so if the script ever fails to load, everything stays visible.
if ('IntersectionObserver' in window) document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu
    const toggle = document.querySelector('.menu-toggle');
    const links = document.getElementById('nav-links');

    if (toggle && links) {
        const setOpen = (open) => {
            toggle.setAttribute('aria-expanded', String(open));
            links.classList.toggle('open', open);
        };
        toggle.addEventListener('click', () => {
            setOpen(toggle.getAttribute('aria-expanded') !== 'true');
        });
        links.addEventListener('click', (e) => {
            if (e.target.closest('a')) setOpen(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    // Header border once the page scrolls
    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Highlight the nav link for the section currently on screen
    const navLinks = document.querySelectorAll('.nav-links a[data-section]');
    const sections = [...navLinks]
        .map((a) => document.getElementById(a.dataset.section))
        .filter(Boolean);
    if (sections.length) {
        const setCurrent = () => {
            const y = window.scrollY + window.innerHeight * 0.35;
            const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
            let current = sections[0];
            sections.forEach((s) => { if (s.offsetTop <= y) current = s; });
            if (atBottom) current = sections[sections.length - 1];
            navLinks.forEach((a) => {
                if (a.dataset.section === current.id) a.setAttribute('aria-current', 'location');
                else a.removeAttribute('aria-current');
            });
        };
        setCurrent();
        window.addEventListener('scroll', setCurrent, { passive: true });
        window.addEventListener('resize', setCurrent);
    }

    // Gentle reveal on scroll
    const items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        items.forEach((el) => io.observe(el));
    } else {
        items.forEach((el) => el.classList.add('in'));
    }

    // Build mailto links in the browser, so the address isn't in the page source
    document.querySelectorAll('[data-email-user]').forEach((a) => {
        a.href = 'mailto:' + a.dataset.emailUser + '@' + a.dataset.emailDomain;
    });

    // Research clips: play only while on screen, and not at all if the visitor prefers less motion
    const clips = document.querySelectorAll('.pub-media video');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clips.forEach((v) => {
        v.removeAttribute('autoplay');
        v.pause();
    });
    if (!calm && 'IntersectionObserver' in window) {
        const vio = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) e.target.play().catch(() => {});
                else e.target.pause();
            });
        }, { threshold: 0.25 });
        clips.forEach((v) => vio.observe(v));
    }

    // Research page: filter publications by tag
    const filter = document.querySelector('.pub-filter');
    if (filter) {
        const buttons = filter.querySelectorAll('button');
        const pubs = document.querySelectorAll('.pub');
        const groups = document.querySelectorAll('.year-group');
        const empty = document.querySelector('.pub-empty');
        const apply = (tag) => {
            buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === tag)));
            pubs.forEach((p) => {
                const show = tag === 'all' || p.dataset.tags.split(' ').includes(tag);
                p.hidden = !show;
                if (show) p.classList.add('in');
            });
            let any = false;
            groups.forEach((g) => {
                const visible = g.querySelector('.pub:not([hidden])') !== null;
                g.hidden = !visible;
                any = any || visible;
            });
            if (empty) empty.hidden = any;
        };
        buttons.forEach((b) => b.addEventListener('click', () => {
            apply(b.dataset.filter);
            // Keep the choice in the address, so a filtered view can be shared (e.g. projects.html#tactile)
            history.replaceState(null, '', b.dataset.filter === 'all' ? location.pathname : '#' + b.dataset.filter);
        }));
        const fromHash = decodeURIComponent(location.hash.slice(1));
        if ([...buttons].some((b) => b.dataset.filter === fromHash)) apply(fromHash);
        filter.hidden = false;
    }

    // Open links to other sites in a new tab
    document.querySelectorAll('a[href^="http"]').forEach((a) => {
        if (a.hostname !== location.hostname) {
            a.target = '_blank';
            a.rel = 'noopener';
        }
    });
});
