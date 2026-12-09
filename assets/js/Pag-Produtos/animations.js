/* Animações GSAP exclusivas do catálogo de produtos. */
(() => {
    const gsap = window.gsap;
    if (!gsap) return;

    const ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Revela o conteúdo principal; o rodapé fica fora do gatilho para nunca permanecer invisível no mobile.
    const revealTargets = [
        ...document.querySelectorAll(
            "main > div > section:first-child, #categoryTabs, main > section",
        ),
    ];

    revealTargets.forEach((element, index) => {
        if (reducedMotion) {
            gsap.set(element, { clearProps: "opacity,transform,visibility" });
            return;
        }

        gsap.fromTo(
            element,
            { autoAlpha: 0, y: 22 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                delay: (index % 4) * 0.07,
                ease: "power3.out",
                scrollTrigger: ScrollTrigger
                    ? { trigger: element, start: "top 88%", once: true }
                    : undefined,
            },
        );
    });

    if (!reducedMotion) {
        // O hover move o card e aproxima a imagem sem competir com a opacidade da entrada.
        document.querySelectorAll("#productCatalogGrid article").forEach((card) => {
            const image = card.querySelector("img");
            card.addEventListener("mouseenter", () => {
                gsap.to(card, { y: -4, duration: 0.22, ease: "power2.out", overwrite: true });
                if (image)
                    gsap.to(image, {
                        scale: 1.05,
                        duration: 0.3,
                        ease: "power2.out",
                        overwrite: true,
                    });
            });
            card.addEventListener("mouseleave", () => {
                gsap.to(card, { y: 0, duration: 0.22, ease: "power2.out", overwrite: true });
                if (image)
                    gsap.to(image, {
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out",
                        overwrite: true,
                    });
            });
        });

        document.addEventListener("pointerdown", (event) => {
            const control = event.target.closest(
                "#categoryTabs .category-tab, [data-pricing-mode], [data-processor-filter], [data-filter-ram], [data-reset-filters], .product-pagination__dot",
            );
            if (control)
                gsap.to(control, {
                    scale: 0.97,
                    duration: 0.12,
                    ease: "power1.out",
                    overwrite: true,
                });
        });
        window.addEventListener("pointerup", () => {
            gsap.to(
                "#categoryTabs .category-tab, [data-pricing-mode], [data-processor-filter], [data-filter-ram], [data-reset-filters], .product-pagination__dot",
                {
                    scale: 1,
                    duration: 0.18,
                    ease: "back.out(2)",
                    overwrite: true,
                },
            );
        });
        document.addEventListener("pointerover", (event) => {
            const dot = event.target.closest(".product-pagination__dot");
            if (dot)
                gsap.to(dot, { scale: 1.15, duration: 0.18, ease: "power2.out", overwrite: true });
        });
        document.addEventListener("pointerout", (event) => {
            const dot = event.target.closest(".product-pagination__dot");
            if (dot && !dot.contains(event.relatedTarget))
                gsap.to(dot, { scale: 1, duration: 0.18, ease: "power2.out", overwrite: true });
        });
    }

    // API usada pelo catálogo para animar resultados, preços e paginação.
    window.DisporProductAnimations = {
        enterCards(elements) {
            const targets = Array.from(elements || []);
            if (!targets.length) return;
            if (reducedMotion) {
                gsap.set(targets, { clearProps: "opacity,transform,visibility" });
                return;
            }
            gsap.fromTo(
                targets,
                { y: 12, scale: 0.985 },
                {
                    y: 0,
                    scale: 1,
                    duration: 0.36,
                    stagger: 0.045,
                    ease: "power3.out",
                    overwrite: true,
                },
            );
        },
        pulse(element) {
            if (!element) return;
            if (reducedMotion) {
                gsap.set(element, { clearProps: "opacity,transform,visibility" });
                return;
            }
            gsap.fromTo(
                element,
                { autoAlpha: 0.45, y: 2 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.32,
                    ease: "power2.out",
                    clearProps: "opacity,transform,visibility",
                },
            );
        },
        activatePageDot(element) {
            if (!element || reducedMotion) return;
            gsap.fromTo(
                element,
                { width: 9 },
                { width: 24, duration: 0.24, ease: "power2.out", overwrite: true },
            );
        },

    };
})();
