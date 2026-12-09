/* Animações GSAP exclusivas da página principal. */
(() => {
    const gsap = window.gsap;
    if (!gsap) return;

    const ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Elementos que entram em cena conforme o usuário percorre a página.
    const revealTargets = [
        ...document.querySelectorAll(
            ".featured-product__container, .journey-step, #beneficios .grid > div, #contato > .max-w-7xl > .flex, #rodape",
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

    // Anima os cards da grade em sequência quando a seção entra na tela.
    const equipmentCards = gsap.utils.toArray("#equipamentos .equipment-card");
    if (equipmentCards.length && !reducedMotion) {
        gsap.fromTo(
            equipmentCards,
            { autoAlpha: 0.35, y: 26, scale: 0.985 },
            {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.62,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "opacity,visibility,transform",
                scrollTrigger: ScrollTrigger
                    ? {
                          trigger: "#equipamentos .equipment-grid",
                          start: "top 82%",
                          once: true,
                      }
                    : undefined,
            },
        );
    } else if (equipmentCards.length) {
        gsap.set(equipmentCards, { clearProps: "opacity,visibility,transform" });
    }

    const journeyLine = document.querySelector(".journey-steps__progress");
    if (journeyLine && !reducedMotion) {
        const journeyMedia = gsap.matchMedia();
        const scrollTrigger = ScrollTrigger
            ? { trigger: journeyLine.parentElement, start: "top 72%", once: true }
            : undefined;
        journeyMedia.add("(min-width: 768px)", () =>
            gsap.fromTo(
                journeyLine,
                { scaleX: 0 },
                { scaleX: 1, duration: 1.1, ease: "power2.out", scrollTrigger },
            ),
        );
        journeyMedia.add("(max-width: 767px)", () =>
            gsap.fromTo(
                journeyLine,
                { scaleY: 0 },
                { scaleY: 1, duration: 1.1, ease: "power2.out", scrollTrigger },
            ),
        );
    }

    const title = document.querySelector("[data-typewriter-title]");
    if (title) {
        const textNodes = [];
        const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) textNodes.push(walker.currentNode);

        const letters = [];
        textNodes.forEach((textNode) => {
            if (!textNode.nodeValue.trim()) return;
            const fragment = document.createDocumentFragment();
            for (const character of textNode.nodeValue) {
                if (/\s/.test(character)) {
                    fragment.append(document.createTextNode(character));
                    continue;
                }
                const letter = document.createElement("span");
                letter.className = "hero-title__char";
                letter.textContent = character;
                fragment.append(letter);
                letters.push(letter);
            }
            textNode.replaceWith(fragment);
        });

        const subtitle = title.parentElement.querySelector(":scope > p");
        const cta = title.parentElement.querySelector(".hero-actions");
        if (reducedMotion) {
            gsap.set([...letters, subtitle, cta].filter(Boolean), { clearProps: "all" });
        } else {
            gsap.set(letters, { autoAlpha: 0 });
            const timeline = gsap.timeline().to(letters, {
                autoAlpha: 1,
                duration: 0.01,
                stagger: 0.09,
                ease: "none",
            });
            if (subtitle)
                timeline.fromTo(
                    subtitle,
                    { autoAlpha: 0, y: 20 },
                    { autoAlpha: 1, y: 0, duration: 0.65, ease: "power3.out" },
                    "+=0.12",
                );
            if (cta)
                timeline.fromTo(
                    cta,
                    { autoAlpha: 0, y: 20 },
                    { autoAlpha: 1, y: 0, duration: 0.65, ease: "power3.out" },
                    "+=0.12",
                );
        }
    }

    if (!reducedMotion) {
        document.querySelectorAll("#equipamentos a.group").forEach((card) => {
            const image = card.querySelector("img");
            card.addEventListener("mouseenter", () => {
                // O hover anima só a imagem para não interromper a entrada GSAP do card.
                if (image)
                    gsap.to(image, {
                        scale: 1.04,
                        duration: 0.3,
                        ease: "power2.out",
                        overwrite: true,
                    });
            });
            card.addEventListener("mouseleave", () => {
                if (image)
                    gsap.to(image, {
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out",
                        overwrite: true,
                    });
            });
        });

        document.querySelectorAll(".hero-cta").forEach((button) => {
            const arrow = button.querySelector("svg");
            button.addEventListener("mouseenter", () => {
                gsap.to(button, { y: -3, duration: 0.22, ease: "power2.out", overwrite: true });
                if (arrow)
                    gsap.to(arrow, { x: 4, duration: 0.22, ease: "power2.out", overwrite: true });
            });
            button.addEventListener("mouseleave", () => {
                gsap.to(button, { y: 0, duration: 0.22, ease: "power2.out", overwrite: true });
                if (arrow)
                    gsap.to(arrow, { x: 0, duration: 0.22, ease: "power2.out", overwrite: true });
            });
        });
    }

    window.DisporHomeAnimations = {
        fadeHeroMedia(poster, video) {
            if (reducedMotion) {
                gsap.set(video, { autoAlpha: 1 });
                gsap.set(poster, { autoAlpha: 0 });
                return;
            }
            gsap.to(video, { autoAlpha: 1, duration: 0.9, ease: "power1.out" });
            gsap.to(poster, { autoAlpha: 0, duration: 0.8, ease: "power1.out" });
        },
    };
})();
