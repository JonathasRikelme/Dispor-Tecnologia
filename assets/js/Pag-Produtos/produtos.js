/* Interações do catálogo de produtos Dispor. */
const currentPrices = {
    haas: {
        "notebook-pro": {
            value: "189",
            amount: 189,
            suffix: ",00 /mês",
            label: "Assinatura mensal flexível",
        },
        "notebook-essential": {
            value: "149",
            amount: 149,
            suffix: ",00 /mês",
            label: "Assinatura mensal flexível",
        },
        "notebook-inspiron": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        workstation: {
            value: "289",
            amount: 289,
            suffix: ",00 /mês",
            label: "Assinatura mensal flexível",
        },
        monitor: {
            value: "69",
            amount: 69,
            suffix: ",00 /mês",
            label: "Assinatura mensal flexível",
        },
        "monitor-3green": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "monitor-vx-pro": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "headset-havit-fuxi-h3": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "headset-multi-ph002": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "switch-tplink-tlsg1016d": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "cabo-rede-cat5-10m": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        headset: {
            value: "39",
            amount: 39,
            suffix: ",00 /mês",
            label: "Assinatura mensal flexível",
        },
        dock: { value: "49", amount: 49, suffix: ",00 /mês", label: "Assinatura mensal flexível" },
    },
    compra: {
        "notebook-pro": {
            value: "4.890",
            amount: 4890,
            suffix: ",00 à vista",
            label: "Aquisição direta corporativa",
        },
        "notebook-essential": {
            value: "3.650",
            amount: 3650,
            suffix: ",00 à vista",
            label: "Aquisição direta corporativa",
        },
        "notebook-inspiron": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        workstation: {
            value: "7.990",
            amount: 7990,
            suffix: ",00 à vista",
            label: "Aquisição direta corporativa",
        },
        monitor: {
            value: "890",
            amount: 890,
            suffix: ",00 à vista",
            label: "Aquisição direta corporativa",
        },
        "monitor-3green": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "monitor-vx-pro": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "headset-havit-fuxi-h3": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "headset-multi-ph002": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "switch-tplink-tlsg1016d": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        "cabo-rede-cat5-10m": {
            value: "Sob consulta",
            amount: 0,
            suffix: "",
            label: "Preço sob consulta",
        },
        headset: {
            value: "450",
            amount: 450,
            suffix: ",00 à vista",
            label: "Aquisição direta corporativa",
        },
        dock: {
            value: "590",
            amount: 590,
            suffix: ",00 à vista",
            label: "Aquisição direta corporativa",
        },
    },
};

const categoryLabels = {
    all: "Todos os Equipamentos (13 modelos)",
    notebooks: "Notebooks (4 modelos)",
    monitores: "Monitores (3 modelos)",
    acessorios: "Acessórios & Headsets (3 modelos)",
    docks: "Docks & Periféricos (3 modelos)",
};

const rangeSettings = {
    haas: {
        min: 49,
        max: 600,
        value: 600,
        suffix: "/mês",
        title: "Valor Mensal",
        minLabel: "R$ 49",
        maxLabel: "R$ 600+",
    },
    compra: {
        min: 450,
        max: 8000,
        value: 5000,
        suffix: " à vista",
        title: "Valor de Compra",
        minLabel: "R$ 450",
        maxLabel: "R$ 8.000+",
    },
};

let currentCategory = "all";
let currentMode = "haas";
let lastFocusedCard = null;
let searchTimer = null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const searchInput = document.getElementById("catalogSearchInput");
const priceRange = document.querySelector("[data-price-range]");
const modal = document.getElementById("productDetailModal");
const pagination = document.getElementById("productPagination");
const productsPerPage = 9;
let currentPage = 0;

function normalizeText(value) {
    return value
        .toLocaleLowerCase("pt-BR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function selectedUseCases() {
    return Array.from(document.querySelectorAll("[data-use-case-filter]:checked")).map(
        (input) => input.dataset.useCaseFilter,
    );
}

function setCategoryAppearance(activeButton) {
    document.querySelectorAll("[data-category-filter]").forEach((button) => {
        const isActive = button === activeButton;
        button.setAttribute("aria-pressed", String(isActive));
        button.classList.remove(
            "bg-slate-100",
            "text-slate-700",
            "hover:bg-slate-200/70",
            "bg-slate-900",
            "text-white",
            "shadow-sm",
        );
        button.classList.add(
            ...(isActive
                ? ["bg-slate-900", "text-white", "shadow-sm"]
                : ["bg-slate-100", "text-slate-700", "hover:bg-slate-200/70"]),
        );
    });
}

function selectCategory(categoryKey, button) {
    currentCategory = categoryKey;
    setCategoryAppearance(button);
    const badge = document.getElementById("activeFilterBadge");
    if (badge) badge.textContent = categoryLabels[categoryKey] || categoryLabels.all;
    filterCards();
}

function setModeAppearance(mode) {
    const haasButton = document.getElementById("toggleHaas");
    const purchaseButton = document.getElementById("toggleCompra");
    const isHaas = mode === "haas";
    const activeClasses = [
        "bg-surface-container-lowest",
        "text-secondary",
        "font-bold",
        "shadow-sm",
    ];
    const inactiveClasses = ["text-on-surface-variant"];

    [haasButton, purchaseButton].forEach((button, index) => {
        if (!button) return;
        const isActive = index === 0 ? isHaas : !isHaas;
        button.setAttribute("aria-pressed", String(isActive));
        button.classList.remove(
            ...activeClasses,
            ...inactiveClasses,
            "bg-white",
            "text-slate-900",
            "text-slate-500",
            "hover:text-slate-900",
        );
        button.classList.add(...(isActive ? activeClasses : inactiveClasses));
    });
}

function formatPrice(amount) {
    return amount.toLocaleString("pt-BR");
}

function updateRangeForMode(mode, resetValue = true) {
    if (!priceRange) return;
    const settings = rangeSettings[mode];
    priceRange.min = String(settings.min);
    priceRange.max = String(settings.max);
    if (resetValue) priceRange.value = String(settings.value);

    const title = document.getElementById("priceRangeTitle");
    const minimum = document.getElementById("priceRangeMin");
    const maximum = document.getElementById("priceRangeMax");
    if (title) title.textContent = settings.title;
    if (minimum) minimum.textContent = settings.minLabel;
    if (maximum) maximum.textContent = settings.maxLabel;
    updateRangeLabel();
}

function updateRangeLabel() {
    if (!priceRange) return;
    const label = document.getElementById("rangeDisplay");
    if (label) {
        label.textContent = `Até R$ ${formatPrice(Number(priceRange.value))}${rangeSettings[currentMode].suffix}`;
    }
}

function animatePriceChange(element) {
    window.DisporProductAnimations?.pulse(element);
}

function setMode(mode) {
    if (!currentPrices[mode] || mode === currentMode) return;
    currentMode = mode;
    setModeAppearance(mode);

    document.querySelectorAll("#productCatalogGrid article").forEach((card) => {
        const product = currentPrices[mode][card.dataset.productKey];
        if (!product) return;

        const value = card.querySelector(".price-value");
        const suffix = card.querySelector(".price-suffix");
        const label = card.querySelector(".price-mode-label");
        if (value) value.textContent = product.value;
        if (suffix) suffix.textContent = product.suffix;
        if (label) label.textContent = product.label;
        animatePriceChange(value);
    });

    updateRangeForMode(mode);
    filterCards();
}

function setChipAppearance(button, active, activeClasses, idleClasses) {
    button.setAttribute("aria-pressed", String(active));
    button.classList.remove(...activeClasses, ...idleClasses);
    button.classList.add(...(active ? activeClasses : idleClasses));
}

let selectedProcessor =
    document.querySelector('[data-processor-filter][aria-pressed="true"]')?.dataset
        .processorFilter || "";
let selectedRam =
    document.querySelector('[data-filter-ram][aria-pressed="true"]')?.dataset.filterRam || "";

const processorActiveClasses = ["bg-slate-900", "text-white", "font-medium"];
const processorIdleClasses = [
    "bg-slate-50",
    "border",
    "border-slate-100",
    "text-slate-600",
    "hover:border-slate-300",
    "transition-colors",
];
const ramActiveClasses = ["bg-slate-900", "text-white", "font-medium", "cursor-pointer"];
const ramIdleClasses = [
    "bg-slate-50",
    "border",
    "border-slate-100",
    "text-slate-600",
    "hover:border-slate-300",
    "cursor-pointer",
    "transition-colors",
];

function onProcessorFilterClick(button) {
    const next =
        selectedProcessor === button.dataset.processorFilter ? "" : button.dataset.processorFilter;
    selectedProcessor = next;
    document.querySelectorAll("[data-processor-filter]").forEach((chip) => {
        setChipAppearance(
            chip,
            chip === button && Boolean(next),
            processorActiveClasses,
            processorIdleClasses,
        );
    });
    filterCards();
}

function onRamFilterClick(button) {
    const next = selectedRam === button.dataset.filterRam ? "" : button.dataset.filterRam;
    selectedRam = next;
    document.querySelectorAll("[data-filter-ram]").forEach((chip) => {
        setChipAppearance(chip, chip === button && Boolean(next), ramActiveClasses, ramIdleClasses);
    });
    filterCards();
}

function updateResultsCount(count) {
    const result = document.getElementById("resultsCount");
    if (!result) return;
    const noun = count === 1 ? "equipamento selecionado" : "equipamentos selecionados";
    result.textContent = `Exibindo ${count} ${noun}`;
}

function renderPagination(matchingCards) {
    if (!pagination) return;
    const pageCount = Math.ceil(matchingCards.length / productsPerPage);
    currentPage = Math.min(currentPage, Math.max(pageCount - 1, 0));
    pagination.replaceChildren();
    pagination.hidden = pageCount === 0;

    const currentPageCards = [];
    document.querySelectorAll("#productCatalogGrid article").forEach((card) => {
        const matchIndex = matchingCards.indexOf(card);
        const isOnPage =
            matchIndex >= 0 && Math.floor(matchIndex / productsPerPage) === currentPage;
        card.classList.toggle("is-hidden-by-pagination", matchIndex >= 0 && !isOnPage);
        if (isOnPage) currentPageCards.push(card);
    });

    for (let pageIndex = 0; pageIndex < pageCount; pageIndex += 1) {
        const button = document.createElement("button");
        const isCurrentPage = pageIndex === currentPage;
        button.type = "button";
        button.className = "product-pagination__dot";
        button.setAttribute("aria-label", `Ir para a página ${pageIndex + 1}`);
        button.setAttribute("aria-current", isCurrentPage ? "page" : "false");
        button.setAttribute("aria-pressed", String(isCurrentPage));
        button.dataset.pageIndex = String(pageIndex);
        pagination.append(button);
        if (isCurrentPage) window.DisporProductAnimations?.activatePageDot(button);
    }
    window.DisporProductAnimations?.enterCards(currentPageCards);
}

function filterCards() {
    const normalizedSearch = normalizeText(searchInput?.value || "");
    const useCases = selectedUseCases();
    const selectedPrice = Number(priceRange?.value || rangeSettings[currentMode].max);
    const cards = Array.from(document.querySelectorAll("#productCatalogGrid article"));
    let visibleCount = 0;

    cards.forEach((card) => {
        const categoryMatches =
            currentCategory === "all" || card.dataset.category === currentCategory;
        const searchMatches =
            !normalizedSearch || normalizeText(card.textContent).includes(normalizedSearch);
        const cardUseCases = (card.dataset.useCases || "").split(/\s+/).filter(Boolean);
        const useCaseMatches =
            useCases.length === 0 || useCases.some((value) => cardUseCases.includes(value));
        const processorMatches = !selectedProcessor || card.dataset.processor === selectedProcessor;
        const ramMatches = !selectedRam || card.dataset.memory === selectedRam;
        const price = currentPrices[currentMode][card.dataset.productKey]?.amount ?? Infinity;
        const priceMatches = price <= selectedPrice;
        const isVisible =
            categoryMatches &&
            searchMatches &&
            useCaseMatches &&
            processorMatches &&
            ramMatches &&
            priceMatches;
        card.classList.toggle("is-filtered-out", !isVisible);
        if (isVisible) {
            visibleCount += 1;
        }
    });

    const emptyMessage = document.getElementById("noProductsMessage");
    emptyMessage?.classList.toggle("hidden", visibleCount > 0);
    updateResultsCount(visibleCount);
    currentPage = 0;
    renderPagination(cards.filter((card) => !card.classList.contains("is-filtered-out")));
}

function resetFilters() {
    if (searchInput) searchInput.value = "";
    window.clearTimeout(searchTimer);

    document.querySelectorAll("[data-use-case-filter]").forEach((input) => {
        input.checked = false;
    });
    selectedProcessor = "";
    selectedRam = "";
    document.querySelectorAll("[data-processor-filter]").forEach((button) => {
        setChipAppearance(button, false, processorActiveClasses, processorIdleClasses);
    });
    document.querySelectorAll("[data-filter-ram]").forEach((button) => {
        setChipAppearance(button, false, ramActiveClasses, ramIdleClasses);
    });

    currentCategory = "all";
    const allTab = document.querySelector('[data-category-filter="all"]');
    setCategoryAppearance(allTab);
    const badge = document.getElementById("activeFilterBadge");
    if (badge) badge.textContent = categoryLabels.all;
    if (priceRange) {
        priceRange.value = String(rangeSettings[currentMode].max);
        updateRangeLabel();
    }
    filterCards();
}

function openDetailModal(card) {
    if (!modal || !card) return;
    lastFocusedCard = card;

    const title = card.querySelector("h3")?.textContent.trim() || "";
    const specs = Array.from(card.querySelectorAll(".pt-1 span"))
        .map((item) => item.textContent.trim())
        .filter((item) => item && item !== "•")
        .join(" • ");
    const price = currentPrices[currentMode][card.dataset.productKey];

    document.getElementById("modalProductTitle").textContent = title;
    document.getElementById("modalProductDesc").textContent = specs || title;
    document.getElementById("modalProductPrice").textContent = price
        ? price.amount === 0
            ? "Sob consulta"
            : `R$ ${price.value}${price.suffix}`
        : "Consulte a Dispor";
    document.getElementById("modalWhatsAppLink").href =
        `https://wa.me/5581999999999?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20detalhes%20sobre%20o%20${encodeURIComponent(title)}.`;

    modal.classList.remove("hidden", "is-closing");
    modal.classList.add("flex");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-is-open");
    window.DisporProductAnimations?.openModal(modal, modal.querySelector(".modal-panel"));
    modal.querySelector("[data-close-modal]")?.focus();
}

function closeDetailModal() {
    if (!modal || modal.classList.contains("hidden") || modal.classList.contains("is-closing"))
        return;
    modal.classList.add("is-closing");
    modal.setAttribute("aria-hidden", "true");

    const finishClosing = () => {
        modal.classList.add("hidden");
        modal.classList.remove("flex", "is-closing");
        document.body.classList.remove("modal-is-open");
        lastFocusedCard?.focus();
    };

    if (window.DisporProductAnimations) {
        window.DisporProductAnimations.closeModal(
            modal,
            modal.querySelector(".modal-panel"),
            finishClosing,
        );
    } else {
        finishClosing();
    }
}

function bindControls() {
    pagination?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-page-index]");
        if (!button) return;
        currentPage = Number(button.dataset.pageIndex);
        renderPagination(
            Array.from(document.querySelectorAll("#productCatalogGrid article")).filter(
                (card) => !card.classList.contains("is-filtered-out"),
            ),
        );
        document.getElementById("productCatalogGrid")?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
        });
    });

    document.querySelectorAll("[data-category-filter]").forEach((button) => {
        button.addEventListener("click", () =>
            selectCategory(button.dataset.categoryFilter, button),
        );
    });

    document.querySelectorAll("[data-pricing-mode]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.pricingMode === currentMode));
        button.addEventListener("click", () => setMode(button.dataset.pricingMode));
    });

    document.querySelectorAll("[data-reset-filters]").forEach((button) => {
        button.addEventListener("click", resetFilters);
    });

    document
        .querySelectorAll("[data-use-case-filter]")
        .forEach((input) => input.addEventListener("change", filterCards));

    document.querySelectorAll("[data-processor-filter]").forEach((button) => {
        button.addEventListener("click", () => onProcessorFilterClick(button));
    });

    document.querySelectorAll("[data-filter-ram]").forEach((button) => {
        button.addEventListener("click", () => onRamFilterClick(button));
    });

    priceRange?.addEventListener("input", () => {
        updateRangeLabel();
        filterCards();
    });

    searchInput?.addEventListener("input", () => {
        window.clearTimeout(searchTimer);
        searchTimer = window.setTimeout(filterCards, 100);
    });

    searchInput?.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !searchInput.value) return;
        searchInput.value = "";
        filterCards();
    });

    document.querySelectorAll("[data-close-modal]").forEach((button) => {
        button.addEventListener("click", closeDetailModal);
    });

    modal?.addEventListener("click", (event) => {
        if (event.target === modal) closeDetailModal();
    });

    modal?.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            closeDetailModal();
            return;
        }
        if (event.key !== "Tab") return;

        const focusable = Array.from(
            modal.querySelectorAll(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });

    document.querySelectorAll("[data-open-details]").forEach((card) => {
        const title = card.querySelector("h3")?.textContent.trim();
        if (title) card.setAttribute("aria-label", `Ver detalhes de ${title}`);
        card.addEventListener("click", (event) => {
            if (event.target.closest("a, button, input, label")) return;
            openDetailModal(card);
        });
        card.addEventListener("keydown", (event) => {
            if (event.target !== card || !["Enter", " "].includes(event.key)) return;
            event.preventDefault();
            openDetailModal(card);
        });
    });
}

bindControls();
updateRangeForMode(currentMode, false);
filterCards();
