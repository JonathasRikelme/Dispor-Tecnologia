/* Menu compacto e navegação por âncoras da página principal. */
(() => {
    const hero = document.querySelector("#hero");
    const heroVideo = document.querySelector(".hero__video");

    // Adia a transferência do vídeo até a página estar pronta e respeita redução de movimento.
    const loadHeroVideo = () => {
        if (!hero || !heroVideo || !heroVideo.dataset.src) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        heroVideo.preload = "auto";
        heroVideo.addEventListener(
            "canplay",
            async () => {
                try {
                    heroVideo.muted = true;
                    await heroVideo.play();
                    hero.classList.add("hero--video-playing");
                    window.DisporHomeAnimations?.fadeHeroMedia(
                        hero.querySelector(".hero__poster"),
                        heroVideo,
                    );
                } catch (error) {
                    // A imagem permanece como fallback se o navegador bloquear a reprodução.
                    heroVideo.pause();
                }
            },
            { once: true },
        );
        heroVideo.addEventListener("error", () => heroVideo.pause(), { once: true });
        heroVideo.src = heroVideo.dataset.src;
        heroVideo.load();
    };

    if (document.readyState === "complete") {
        loadHeroVideo();
    } else {
        window.addEventListener("load", loadHeroVideo, { once: true });
    }
    const headerInner = document.querySelector(".header-inner");
    const menuButton = document.querySelector(".nav-toggle");
    const menu = document.querySelector("#primary-navigation");

    const closeMenu = () => {
        if (!headerInner || !menuButton) return;
        headerInner.classList.remove("is-menu-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
    };

    if (headerInner && menuButton && menu) {
        menuButton.addEventListener("click", () => {
            const isOpen = menuButton.getAttribute("aria-expanded") === "true";
            headerInner.classList.toggle("is-menu-open", !isOpen);
            menuButton.setAttribute("aria-expanded", String(!isOpen));
            menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
        });

        menu.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMenu();
        });

        window.matchMedia("(min-width: 768px)").addEventListener("change", closeMenu);
    }
})();
