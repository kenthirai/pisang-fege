const STORE_CONFIG = {
    storeName: "Pisang FeGe",
    logoFile: "fege.png",
    heroDecorFile: "pisang.webp",
    whatsappNumber: "6285895108916",
    whatsappDisplay: "085895108916",
    instagram: "pisang_fege",
    tiktok: "pisang_fege",
    address: "Jl. Sunan Giri No. 82, Kawisanyar, Kebomas, Gresik (Teras Giri)",
    coordinates: "-7.1691745, 112.6362787",
    statusMode: "auto", // "auto", "open", "closed", "closing_soon", "emergency_closed"
    statusMessage: "",
    bannerAnnouncement: "",
    allowOrderWhenClosed: true,
    promoEnabled: true,
    promoBanner: {
        enabled: true,
        image: "",
        imageAlt: "Banner Promo Pisang FeGe",
        imageLink: "",
        badge: "PROMO",
        title: "Hemat Pakai Kode FEGEHEMAT!",
        desc: "Dapatkan potongan Rp 2.000 untuk minimal belanja Rp 25.000 langsung saat checkout.",
        ctaText: "Salin Kode",
        ctaCopy: "FEGEHEMAT"
    },
    openHour: 14,
    closeHour: 22,
    hoursText: "14.00 - 22.00 WIB",
    openDaysText: "Buka Setiap Hari",
    promoCodes: {
        "FEGEHEMAT": { type: "nominal", value: 2000, minOrder: 25000, desc: "Potongan Rp 2.000 (Min. belanja Rp 25.000)" },
        "TERASGIRI": { type: "percent", value: 10, minOrder: 40000, desc: "Diskon 10% (Min. belanja Rp 40.000)" }
    },
    paymentDetails: {
        "QRIS (Scan Barcode)": {
            title: "Pembayaran via QRIS",
            desc: "Barcode QRIS resmi Pisang FeGe akan dikirimkan langsung di chat WhatsApp setelah Anda klik tombol Kirim Pesanan.",
            copyText: ""
        },
        "E-Wallet (DANA / GoPay / OVO / ShopeePay)": {
            title: "Transfer E-Wallet (DANA / GoPay / OVO)",
            desc: "Nomor Tujuan: 085895108916 (a.n. Pisang FeGe). Silakan kirim bukti transfer di WhatsApp.",
            copyText: "085895108916"
        },
        "Transfer Bank BCA": {
            title: "Transfer Bank BCA",
            desc: "No. Rekening BCA: 1234567890 (a.n. Pisang FeGe) — *Ubah nomor rekening ini di kode STORE_CONFIG",
            copyText: "1234567890"
        }
    }
};

const LOADER_CONFIG = {
    intervalMs: 55,
    stepAwal: 3,
    stepTengah: 2,
    stepAkhir: 2,
    jedaSelesaiMs: 550,
    durasiFadeOutMs: 700
};

/* =================================================================
   DAFTAR MENU & GAMBAR PRODUK (DIMUAT DARI data/menu.json)
   Array di bawah berfungsi sebagai fallback jika halaman dibuka tanpa server (file://)
   ================================================================= */
let MENU_ITEMS = [
    {
        id: "pisang-original",
        name: "Pisang Original",
        price: 14000,
        category: "utama",
        badge: "Klasik",
        desc: "Pisang goreng crispy renyah di luar, lembut manis di dalam dengan taburan gula halus spesial.",
        image: "images/pisang-original.webp"
    },
    {
        id: "pisang-gula-palm",
        name: "Pisang Gula Palm",
        price: 16000,
        category: "utama",
        badge: "Favorit",
        desc: "Perpaduan pisang crispy hangat dengan karamelisasi gula palm aromatik yang manis legit.",
        image: "images/pisang-gula-palm.webp"
    },
    {
        id: "pisang-keju",
        name: "Pisang Keju",
        price: 19000,
        category: "utama",
        badge: "Best Seller",
        desc: "Pisang crispy melimpah parutan keju cheddar gurih berpadu susu kental manis.",
        image: "images/pisang-keju.webp"
    },
    {
        id: "pisang-coklat",
        name: "Pisang Coklat",
        price: 19000,
        category: "utama",
        badge: "Best Seller",
        desc: "Lumeran saus coklat premium tebal yang menyelimuti setiap potongan pisang crispy.",
        image: "images/pisang-coklat.webp"
    },
    {
        id: "pisang-tiramisu",
        name: "Pisang Tiramisu",
        price: 19000,
        category: "utama",
        badge: "Lumer",
        desc: "Glaze tiramisu creamy dengan aroma kopi lembut yang memanjakan lidah.",
        image: "images/pisang-tiramisu.webp"
    },
    {
        id: "pisang-cappucino",
        name: "Pisang Cappucino",
        price: 19000,
        category: "utama",
        badge: "Aromatik",
        desc: "Saus glaze cappucino manis-pahit seimbang, cocok untuk pecinta rasa kopi.",
        image: "images/pisang-cappucino.webp"
    },
    {
        id: "pisang-greentea",
        name: "Pisang Greentea",
        price: 20000,
        category: "utama",
        badge: "Premium",
        desc: "Balutan glaze matcha greentea otentik yang wangi, manis, dan super lumer.",
        image: "images/pisang-greentea.webp"
    },
    {
        id: "mix-2-rasa",
        name: "Mix 2 Rasa (Kec. Keju)",
        price: 21000,
        category: "spesial",
        isMix: true,
        badge: "Combo 2 Rasa",
        desc: "Bebas kombinasikan 2 varian rasa favoritmu dalam 1 box! (Kecuali varian Keju).",
        image: "images/mix-2-rasa.webp"
    }
];

let EXTRA_TOPPINGS = [
    { id: "top-milo", name: "Milo", price: 5000 },
    { id: "top-oreo", name: "Oreo", price: 5000 },
    { id: "top-chocochip", name: "Choco Chip", price: 5000 },
    { id: "top-keju", name: "Keju", price: 5000 }
];

let MIX_FLAVOR_OPTIONS = [
    "Original",
    "Gula Palm",
    "Coklat",
    "Tiramisu",
    "Cappucino",
    "Greentea"
];

let cart = [];
let currentCategory = 'all';
let activeModalItem = null;
let modalQty = 1;
let appliedPromo = null;

function initCirclePreloader() {
    const preloader = document.getElementById("page-preloader");
    const appWrapper = document.getElementById("main-app-wrapper");
    const circleBar = document.getElementById("loader-circle-bar");
    const percentText = document.getElementById("loader-percent-text");
    const statusText = document.getElementById("loader-status-text");
    const loaderLogo = document.getElementById("loader-logo");

    if (loaderLogo) {
        loaderLogo.src = STORE_CONFIG.logoFile;
    }

    const radius = 68;
    const circumference = 2 * Math.PI * radius;
    circleBar.style.strokeDasharray = `${circumference}`;
    circleBar.style.strokeDashoffset = `${circumference}`;

    let currentPercent = 0;
    let pageFullyLoaded = document.readyState === "complete";

    window.addEventListener("load", () => {
        pageFullyLoaded = true;
    });

    const updateCircleProgress = (pct) => {
        const offset = circumference - (pct / 100) * circumference;
        circleBar.style.strokeDashoffset = offset;
        percentText.textContent = `${pct}%`;

        if (pct < 35) {
            statusText.textContent = "Menyiapkan dapur Pisang FeGe...";
        } else if (pct < 70) {
            statusText.textContent = "Memuat katalog rasa & topping...";
        } else if (pct < 100) {
            statusText.textContent = "Hampir siap disajikan...";
        } else {
            statusText.innerHTML = `<i class="fa-solid fa-circle-check text-green-700 mr-1"></i> Selamat datang di Pisang FeGe!`;
        }
    };

    const interval = setInterval(() => {
        if (currentPercent >= 90 && !pageFullyLoaded) {
            return;
        }

        let step = LOADER_CONFIG.stepAkhir;
        if (currentPercent < 60) {
            step = LOADER_CONFIG.stepAwal;
        } else if (currentPercent < 90) {
            step = LOADER_CONFIG.stepTengah;
        }

        currentPercent = Math.min(100, currentPercent + step);
        updateCircleProgress(currentPercent);

        if (currentPercent >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                appWrapper.classList.remove("opacity-0");
                appWrapper.classList.add("opacity-100");
                document.body.classList.remove("is-loading");

                preloader.classList.add("opacity-0", "scale-105", "pointer-events-none");
                setTimeout(() => {
                    preloader.style.display = "none";
                }, LOADER_CONFIG.durasiFadeOutMs);
            }, LOADER_CONFIG.jedaSelesaiMs);
        }
    }, LOADER_CONFIG.intervalMs);
}

function syncCartPrices() {
    let changed = false;
    cart.forEach(item => {
        const menuItem = MENU_ITEMS.find(m => m.id === item.id);
        if (!menuItem) return;

        let toppingCost = 0;
        if (Array.isArray(item.toppings)) {
            item.toppings = item.toppings.map(top => {
                const latestTop = EXTRA_TOPPINGS.find(t => t.id === top.id);
                const updatedTop = latestTop ? { ...latestTop } : top;
                toppingCost += updatedTop.price;
                return updatedTop;
            });
        }

        const newUnitPrice = menuItem.price + toppingCost;
        if (item.unitPrice !== newUnitPrice || item.name !== menuItem.name) {
            item.unitPrice = newUnitPrice;
            item.name = menuItem.name;
            changed = true;
        }
    });

    if (changed) {
        saveState();
    }
}

function copyCoordinates() {
    copyTextToClipboard(STORE_CONFIG.coordinates, "Koordinat berhasil disalin!");
}

function applyStoreConfigToDOM() {
    const logoIds = ["loader-logo", "store-logo", "about-logo", "footer-logo"];
    logoIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && STORE_CONFIG.logoFile) {
            el.src = STORE_CONFIG.logoFile;
        }
    });

    const heroDecorEl = document.getElementById("hero-decor-img");
    if (heroDecorEl && STORE_CONFIG.heroDecorFile) {
        heroDecorEl.src = STORE_CONFIG.heroDecorFile;
    }

    const headerName = document.getElementById("header-store-name");
    if (headerName) headerName.textContent = STORE_CONFIG.storeName;

    const addressIds = ["display-address", "footer-address", "checkout-address"];
    addressIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = STORE_CONFIG.address;
    });

    const hoursText = STORE_CONFIG.hoursText || `${String(STORE_CONFIG.openHour).padStart(2, "0")}.00 - ${String(STORE_CONFIG.closeHour).padStart(2, "0")}.00 WIB`;
    ["display-hours", "about-hours", "footer-hours"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = hoursText;
    });

    const footerOpenDays = document.getElementById("footer-open-days");
    if (footerOpenDays && STORE_CONFIG.openDaysText) {
        footerOpenDays.textContent = STORE_CONFIG.openDaysText;
    }

    // Koordinat & Link Google Maps
    const coords = (STORE_CONFIG.coordinates || "").trim();
    if (coords) {
        const queryCoords = encodeURIComponent(coords.replace(/\s+/g, ""));
        const mapsUrl = `https://www.google.com/maps?q=${queryCoords}`;
        const embedUrl = `https://maps.google.com/maps?q=${queryCoords}&z=17&output=embed`;

        const footerCoords = document.getElementById("footer-coordinates");
        if (footerCoords) footerCoords.textContent = coords;

        ["hero-maps-link", "about-maps-link", "footer-maps-link"].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.href = mapsUrl;
        });

        const iframe = document.getElementById("footer-maps-iframe");
        if (iframe && iframe.getAttribute("src") !== embedUrl) {
            iframe.src = embedUrl;
        }
    }

    // Kontak & Sosial Media
    const waLink = document.getElementById("footer-wa-link");
    const waText = document.getElementById("footer-wa-text");
    if (waLink && STORE_CONFIG.whatsappNumber) {
        waLink.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}`;
    }
    if (waText && STORE_CONFIG.whatsappDisplay) {
        waText.textContent = STORE_CONFIG.whatsappDisplay;
    }

    const igHandle = (STORE_CONFIG.instagram || "").replace(/^@/, "");
    const igLink = document.getElementById("footer-ig-link");
    const igText = document.getElementById("footer-ig-text");
    if (igLink && igHandle) igLink.href = `https://instagram.com/${igHandle}`;
    if (igText && igHandle) igText.textContent = `@${igHandle}`;

    const tiktokHandle = (STORE_CONFIG.tiktok || "").replace(/^@/, "");
    const tiktokLink = document.getElementById("footer-tiktok-link");
    const tiktokText = document.getElementById("footer-tiktok-text");
    if (tiktokLink && tiktokHandle) tiktokLink.href = `https://tiktok.com/@${tiktokHandle}`;
    if (tiktokText && tiktokHandle) tiktokText.textContent = tiktokHandle;

    // Banner Pengumuman Mendadak / Darurat
    const bannerEl = document.getElementById("store-announcement-banner");
    const bannerTextEl = document.getElementById("store-announcement-text");
    if (bannerEl && bannerTextEl) {
        const announcement = (STORE_CONFIG.bannerAnnouncement || "").trim();
        if (announcement) {
            bannerTextEl.textContent = announcement;
            bannerEl.classList.remove("hidden");
        } else {
            bannerEl.classList.add("hidden");
        }
    }

    // Banner Promo / Info di Bawah Hero (dapat ditutup pengunjung)
    renderHeroPromoBanner();

    updateStoreStatus();
}

function getHeroBannerDismissKey() {
    const b = STORE_CONFIG.promoBanner || {};
    return `fege_banner_closed_${b.image || ""}_${b.title || ""}_${b.desc || ""}`;
}

function renderHeroPromoBanner() {
    const section = document.getElementById("hero-promo-banner");
    const textCard = document.getElementById("hero-banner-text-card");
    const imageCard = document.getElementById("hero-banner-image-card");
    if (!section || !textCard || !imageCard) return;

    const b = STORE_CONFIG.promoBanner || {};
    const imageSrc = (b.image || "").trim();
    const hasTextContent = Boolean((b.title || "").trim() || (b.desc || "").trim());
    let isDismissed = false;
    try {
        isDismissed = sessionStorage.getItem(getHeroBannerDismissKey()) === "1";
    } catch (e) {}

    if (!b.enabled || (!imageSrc && !hasTextContent) || isDismissed) {
        section.classList.add("hidden");
        return;
    }

    if (imageSrc) {
        const imgEl = document.getElementById("hero-banner-image-el");
        const linkEl = document.getElementById("hero-banner-image-link");
        if (imgEl) {
            imgEl.src = imageSrc;
            imgEl.alt = (b.imageAlt || "Banner Promo Pisang FeGe").trim();
        }
        if (linkEl) {
            const href = (b.imageLink || "").trim();
            if (href) {
                linkEl.href = href;
                linkEl.classList.remove("pointer-events-none");
                if (/^https?:\/\//i.test(href)) {
                    linkEl.target = "_blank";
                    linkEl.rel = "noopener noreferrer";
                } else {
                    linkEl.removeAttribute("target");
                    linkEl.removeAttribute("rel");
                }
            } else {
                linkEl.removeAttribute("href");
                linkEl.classList.add("pointer-events-none");
            }
        }
        textCard.classList.add("hidden");
        imageCard.classList.remove("hidden");
        section.classList.remove("hidden");
        return;
    }

    imageCard.classList.add("hidden");
    textCard.classList.remove("hidden");

    const badgeEl = document.getElementById("hero-banner-badge");
    const titleEl = document.getElementById("hero-banner-title");
    const descEl = document.getElementById("hero-banner-desc");
    const ctaBtn = document.getElementById("hero-banner-cta");
    const ctaTextEl = document.getElementById("hero-banner-cta-text");

    if (badgeEl) {
        if ((b.badge || "").trim()) {
            badgeEl.textContent = b.badge.trim();
            badgeEl.classList.remove("hidden");
        } else {
            badgeEl.classList.add("hidden");
        }
    }
    if (titleEl) titleEl.textContent = b.title || "";
    if (descEl) descEl.textContent = b.desc || "";

    if (ctaBtn && ctaTextEl) {
        if ((b.ctaCopy || "").trim()) {
            ctaTextEl.textContent = (b.ctaText || "Salin").trim();
            ctaBtn.classList.remove("hidden");
        } else {
            ctaBtn.classList.add("hidden");
        }
    }

    section.classList.remove("hidden");
}

function closeHeroBanner() {
    const section = document.getElementById("hero-promo-banner");
    if (section) section.classList.add("hidden");
    try {
        sessionStorage.setItem(getHeroBannerDismissKey(), "1");
    } catch (e) {}
}

function handlePromoBannerCta() {
    const code = ((STORE_CONFIG.promoBanner || {}).ctaCopy || "").trim();
    if (!code) return;
    copyTextToClipboard(code, `Kode ${code} berhasil disalin!`);
}

async function loadMenuData() {
    try {
        const response = await fetch("data/menu.json", { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();

        if (data.store && typeof data.store === "object") {
            if (typeof data.store.statusMode === "string") {
                STORE_CONFIG.statusMode = data.store.statusMode;
            }
            if (typeof data.store.statusMessage === "string") {
                STORE_CONFIG.statusMessage = data.store.statusMessage.trim();
            }
            if (typeof data.store.bannerAnnouncement === "string") {
                STORE_CONFIG.bannerAnnouncement = data.store.bannerAnnouncement.trim();
            }
            if (typeof data.store.allowOrderWhenClosed === "boolean") {
                STORE_CONFIG.allowOrderWhenClosed = data.store.allowOrderWhenClosed;
            }
            if (typeof data.store.promoEnabled === "boolean") {
                STORE_CONFIG.promoEnabled = data.store.promoEnabled;
            }
            if (data.store.promoBanner && typeof data.store.promoBanner === "object") {
                STORE_CONFIG.promoBanner = {
                    ...STORE_CONFIG.promoBanner,
                    ...data.store.promoBanner
                };
            }
            if (typeof data.store.openHour === "number") {
                STORE_CONFIG.openHour = data.store.openHour;
            }
            if (typeof data.store.closeHour === "number") {
                STORE_CONFIG.closeHour = data.store.closeHour;
            }
            if (typeof data.store.hoursText === "string" && data.store.hoursText.trim()) {
                STORE_CONFIG.hoursText = data.store.hoursText.trim();
            }
            if (typeof data.store.openDaysText === "string" && data.store.openDaysText.trim()) {
                STORE_CONFIG.openDaysText = data.store.openDaysText.trim();
            }
            if (typeof data.store.address === "string" && data.store.address.trim()) {
                STORE_CONFIG.address = data.store.address.trim();
            }
            if (data.store.location && typeof data.store.location.coordinates === "string" && data.store.location.coordinates.trim()) {
                STORE_CONFIG.coordinates = data.store.location.coordinates.trim();
            }
            if (data.store.contact && typeof data.store.contact === "object") {
                if (typeof data.store.contact.whatsappNumber === "string" && data.store.contact.whatsappNumber.trim()) {
                    STORE_CONFIG.whatsappNumber = data.store.contact.whatsappNumber.trim();
                }
                if (typeof data.store.contact.whatsappDisplay === "string" && data.store.contact.whatsappDisplay.trim()) {
                    STORE_CONFIG.whatsappDisplay = data.store.contact.whatsappDisplay.trim();
                }
                if (typeof data.store.contact.instagram === "string" && data.store.contact.instagram.trim()) {
                    STORE_CONFIG.instagram = data.store.contact.instagram.trim();
                }
                if (typeof data.store.contact.tiktok === "string" && data.store.contact.tiktok.trim()) {
                    STORE_CONFIG.tiktok = data.store.contact.tiktok.trim();
                }
            }
            if (data.store.photos && typeof data.store.photos === "object") {
                if (typeof data.store.photos.logo === "string" && data.store.photos.logo.trim()) {
                    STORE_CONFIG.logoFile = data.store.photos.logo.trim();
                }
                if (typeof data.store.photos.heroDecor === "string" && data.store.photos.heroDecor.trim()) {
                    STORE_CONFIG.heroDecorFile = data.store.photos.heroDecor.trim();
                }
            }
            applyStoreConfigToDOM();
        }

        if (data.promoCodes && typeof data.promoCodes === "object") {
            STORE_CONFIG.promoCodes = data.promoCodes;
        }
        if (data.paymentDetails && typeof data.paymentDetails === "object") {
            STORE_CONFIG.paymentDetails = data.paymentDetails;
            updatePaymentInfo();
        }

        if (Array.isArray(data.menuItems) && data.menuItems.length > 0) {
            MENU_ITEMS = data.menuItems;
        }
        if (Array.isArray(data.extraToppings)) {
            EXTRA_TOPPINGS = data.extraToppings;
        }
        if (Array.isArray(data.mixFlavorOptions) && data.mixFlavorOptions.length > 0) {
            MIX_FLAVOR_OPTIONS = data.mixFlavorOptions;
        }

        syncCartPrices();
        renderMenu();
        updateCartUI();
    } catch (err) {
        console.warn("Gagal memuat data/menu.json, menggunakan data menu bawaan:", err);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initCirclePreloader();

    loadSavedState();
    applyStoreConfigToDOM();
    renderMenu();
    updatePaymentInfo();
    updateCartUI();
    loadMenuData();

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeCustomModal();
            closeImageModal();
            const drawer = document.getElementById("cart-drawer");
            if (!drawer.classList.contains("hidden")) {
                toggleCartDrawer();
            }
        }
    });
});

function loadSavedState() {
    try {
        const savedCart = localStorage.getItem("fege_cart_v1");
        if (savedCart) cart = JSON.parse(savedCart);
        const savedName = localStorage.getItem("fege_cust_name");
        if (savedName) document.getElementById("cust-name").value = savedName;
    } catch (e) {
        console.warn("Storage tidak tersedia:", e);
    }
}

function saveState() {
    try {
        localStorage.setItem("fege_cart_v1", JSON.stringify(cart));
        const nameVal = document.getElementById("cust-name").value.trim();
        if (nameVal) localStorage.setItem("fege_cust_name", nameVal);
    } catch (e) {}
}

function switchPage(page) {
    const catalogEl = document.getElementById("page-catalog");
    const aboutEl = document.getElementById("page-about");
    const btnCatalog = document.getElementById("nav-tab-catalog");
    const floatBar = document.getElementById("floating-cart-bar");

    if (!catalogEl || !aboutEl) return;

    if (page === "about") {
        catalogEl.classList.add("hidden");
        aboutEl.classList.remove("hidden");
        if (btnCatalog) btnCatalog.classList.remove("hidden");
        if (floatBar) floatBar.classList.add("hidden");
    } else {
        aboutEl.classList.add("hidden");
        catalogEl.classList.remove("hidden");
        if (btnCatalog) btnCatalog.classList.add("hidden");
        if (floatBar) floatBar.classList.remove("hidden");
        updateCartUI();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function isStoreCurrentlyOpen() {
    const mode = (STORE_CONFIG.statusMode || "auto").toLowerCase();
    if (mode === "open" || mode === "closing_soon") return true;
    if (mode === "closed" || mode === "emergency_closed") return false;
    const hour = new Date().getHours();
    return hour >= STORE_CONFIG.openHour && hour < STORE_CONFIG.closeHour;
}

function isOrderingBlocked() {
    return !isStoreCurrentlyOpen() && STORE_CONFIG.allowOrderWhenClosed === false;
}

function updateStoreStatus() {
    const now = new Date();
    const hour = now.getHours();
    const mode = (STORE_CONFIG.statusMode || "auto").toLowerCase();
    const customMsg = (STORE_CONFIG.statusMessage || "").trim();

    const openTimeLabel = `${String(STORE_CONFIG.openHour).padStart(2, "0")}.00`;
    const dot = document.getElementById("store-status-dot");
    const text = document.getElementById("store-status-text");
    const heroDot = document.getElementById("hero-status-dot");
    const heroLabel = document.getElementById("hero-status-label");

    if (mode === "closing_soon") {
        dot.className = "w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0";
        text.textContent = customMsg || "Segera Tutup • Buruan Order";
        if (heroDot) heroDot.className = "w-2 h-2 rounded-full bg-amber-500 animate-pulse";
        if (heroLabel) heroLabel.textContent = customMsg || "Segera Tutup • Order Sekarang";
        return;
    }

    if (mode === "emergency_closed") {
        dot.className = "w-2 h-2 rounded-full bg-red-500 shrink-0";
        text.textContent = customMsg || "Tutup Darurat • Sementara Tutup";
        if (heroDot) heroDot.className = "w-2 h-2 rounded-full bg-red-600";
        if (heroLabel) heroLabel.textContent = customMsg || "Tutup Darurat • Mohon Maaf";
        return;
    }

    const isOpen = mode === "open"
        ? true
        : mode === "closed"
            ? false
            : (hour >= STORE_CONFIG.openHour && hour < STORE_CONFIG.closeHour);

    if (isOpen) {
        dot.className = "w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0";
        text.textContent = customMsg || "Buka • Ambil di Toko";
        if (heroDot) heroDot.className = "w-2 h-2 rounded-full bg-green-500 animate-pulse";
        if (heroLabel) heroLabel.textContent = customMsg || "Sedang Buka • Siap Order";
    } else {
        dot.className = "w-2 h-2 rounded-full bg-red-400 shrink-0";
        text.textContent = customMsg || `Tutup • Buka ${openTimeLabel} WIB`;
        if (heroDot) heroDot.className = "w-2 h-2 rounded-full bg-red-500";
        if (heroLabel) heroLabel.textContent = customMsg || `Tutup • Pre-Order Buka Jam ${openTimeLabel}`;
    }
}

function formatRupiah(num) {
    return "Rp " + num.toLocaleString("id-ID");
}

function showToast(msg) {
    const toast = document.getElementById("toast-box");
    document.getElementById("toast-message").textContent = msg;
    toast.classList.remove("opacity-0", "-translate-y-4", "pointer-events-none");
    toast.classList.add("opacity-100", "translate-y-0");
    
    setTimeout(() => {
        toast.classList.add("opacity-0", "-translate-y-4", "pointer-events-none");
        toast.classList.remove("opacity-100", "translate-y-0");
    }, 2600);
}

function filterCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll(".cat-btn").forEach(btn => {
        btn.classList.remove("bg-fege-black", "text-fege-yellow");
        btn.classList.add("bg-white", "text-fege-black");
    });
    const activeBtn = document.getElementById(`btn-cat-${cat}`);
    if (activeBtn) {
        activeBtn.classList.remove("bg-white", "text-fege-black");
        activeBtn.classList.add("bg-fege-black", "text-fege-yellow");
    }
    renderMenu();
}

function renderMenu() {
    const grid = document.getElementById("menu-grid");
    const keyword = document.getElementById("search-input").value.toLowerCase().trim();

    const filtered = MENU_ITEMS.filter(item => {
        let matchCat = false;
        if (currentCategory === 'all') matchCat = true;
        else if (currentCategory === 'bestseller') matchCat = (item.badge === 'Best Seller' || item.badge === 'Favorit');
        else matchCat = item.category === currentCategory;

        const matchSearch = item.name.toLowerCase().includes(keyword) || item.desc.toLowerCase().includes(keyword);
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full bg-white border-4 border-fege-black rounded-3xl p-8 text-center shadow-brutal">
                <p class="text-3xl mb-2 text-fege-black"><i class="fa-solid fa-magnifying-glass"></i></p>
                <p class="font-display font-bold text-lg text-fege-black">Menu tidak ditemukan</p>
                <p class="text-xs text-gray-600 mt-1">Coba kata kunci lain atau klik "Semua Menu".</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(item => {
        const isSoldOut = Boolean(item.soldOut);
        const orderBlocked = isOrderingBlocked();
        const isDisabled = isSoldOut || orderBlocked;
        const btnLabel = isSoldOut ? "Stok Habis" : orderBlocked ? "Tutup" : "Tambah";
        const btnIcon = isSoldOut ? "fa-ban" : orderBlocked ? "fa-lock" : "fa-plus";

        return `
        <div class="bg-white border-4 border-fege-black rounded-3xl overflow-hidden flex flex-col justify-between shadow-brutal ${isSoldOut ? 'opacity-85' : 'hover:-translate-y-1'} transition-transform">
            <div>
                <!-- Area Gambar Produk -->
                <div onclick="openImageModal('${item.id}')" title="Klik untuk perbesar gambar"
                     class="relative w-full h-40 sm:h-44 bg-fege-light border-b-4 border-fege-black overflow-hidden cursor-pointer group">
                    <img src="${item.image}" alt="${item.name}" loading="lazy"
                         onerror="this.onerror=null; this.src='https://placehold.co/600x600/FEF9C3/121212?text=${encodeURIComponent(item.name)}';"
                         class="w-full h-full object-cover ${isSoldOut ? 'grayscale opacity-70' : 'group-hover:scale-105'} transition-transform duration-300">
                    
                    <!-- Watermark Sudut Kiri Bawah -->
                    <img src="images/watermark.png" alt="Watermark Pisang FeGe" loading="lazy"
                         class="absolute bottom-2 left-2 w-14 h-auto opacity-75 pointer-events-none select-none drop-shadow-sm">

                    <span class="absolute top-2.5 right-2.5 ${isSoldOut ? 'bg-red-600 text-white' : 'bg-fege-yellow text-fege-black'} border-2 border-fege-black px-2 py-0.5 rounded-xl text-[10px] font-extrabold uppercase shadow-brutal-sm">
                        ${isSoldOut ? 'Habis' : item.badge}
                    </span>
                </div>
                <div class="p-3.5 sm:p-4 pb-0">
                    <h4 class="font-display text-base sm:text-lg font-bold text-fege-black leading-snug">
                        ${item.name}
                    </h4>
                    <p class="text-xs text-gray-600 font-medium mt-1 leading-relaxed">
                        ${item.desc}
                    </p>
                </div>
            </div>

            <div class="p-3.5 sm:p-4 pt-3 mt-3 border-t-2 border-dashed border-gray-200 flex items-center justify-between gap-2">
                <div>
                    <span class="block text-[10px] font-bold uppercase text-gray-500">Harga</span>
                    <span class="font-display font-extrabold text-base sm:text-lg text-fege-black">
                        ${formatRupiah(item.price)}
                    </span>
                </div>
                <button onclick="openCustomModal('${item.id}')" ${isDisabled ? 'disabled' : ''}
                        class="${isDisabled ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-fege-black text-fege-yellow hover:bg-fege-dark active:scale-95'} px-3 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1.5 border-2 border-fege-black shadow-brutal-sm transition shrink-0">
                    <i class="fa-solid ${btnIcon}"></i>
                    <span>${btnLabel}</span>
                </button>
            </div>
        </div>
        `;
    }).join("");
}

function openImageModal(itemId) {
    const item = MENU_ITEMS.find(m => m.id === itemId);
    if (!item) return;

    const modal = document.getElementById("image-preview-modal");
    const imgEl = document.getElementById("preview-modal-img");
    const titleEl = document.getElementById("preview-modal-title");
    const priceEl = document.getElementById("preview-modal-price");
    const addBtn = document.getElementById("preview-modal-add-btn");

    titleEl.textContent = item.name;
    imgEl.src = item.image;
    imgEl.alt = item.name;
    priceEl.textContent = formatRupiah(item.price);

    const isSoldOut = Boolean(item.soldOut);
    const orderBlocked = isOrderingBlocked();
    const isDisabled = isSoldOut || orderBlocked;

    addBtn.disabled = isDisabled;
    if (isDisabled) {
        addBtn.className = "bg-gray-300 text-gray-600 cursor-not-allowed px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-1.5 border-2 border-fege-black shadow-brutal-sm transition";
        addBtn.innerHTML = `<i class="fa-solid ${isSoldOut ? 'fa-ban' : 'fa-lock'}"></i><span>${isSoldOut ? 'Stok Habis' : 'Toko Tutup'}</span>`;
        addBtn.onclick = null;
    } else {
        addBtn.className = "bg-fege-black text-fege-yellow hover:bg-fege-dark px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-1.5 border-2 border-fege-black shadow-brutal-sm transition";
        addBtn.innerHTML = `<i class="fa-solid fa-plus"></i><span>Tambah Pesanan</span>`;
        addBtn.onclick = () => {
            closeImageModal();
            openCustomModal(item.id);
        };
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("modal-open");
}

function closeImageModal() {
    const modal = document.getElementById("image-preview-modal");
    if (!modal || modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");

    const customModal = document.getElementById("custom-modal");
    const drawer = document.getElementById("cart-drawer");
    const customHidden = !customModal || customModal.classList.contains("hidden");
    const drawerHidden = !drawer || drawer.classList.contains("hidden");
    if (customHidden && drawerHidden) {
        document.body.classList.remove("modal-open");
    }
}

function openCustomModal(itemId) {
    if (isOrderingBlocked()) {
        showToast("Maaf, toko sedang tutup. Pemesanan sementara ditutup.");
        return;
    }
    const item = MENU_ITEMS.find(m => m.id === itemId);
    if (!item) return;
    if (item.soldOut) {
        showToast(`Maaf, ${item.name} sedang habis!`);
        return;
    }

    activeModalItem = item;
    modalQty = 1;
    document.getElementById("modal-item-name").textContent = item.name;
    document.getElementById("modal-qty").textContent = modalQty;
    document.getElementById("item-note").value = "";

    const mixSection = document.getElementById("mix-flavor-section");
    const mixList = document.getElementById("mix-options-list");
    if (item.isMix) {
        mixSection.classList.remove("hidden");
        mixList.innerHTML = MIX_FLAVOR_OPTIONS.map(flavor => `
            <label class="flex items-center gap-2 bg-white border-2 border-fege-black px-3 py-2 rounded-xl cursor-pointer hover:bg-fege-yellow/30 text-xs font-bold">
                <input type="checkbox" name="mix_flavor" value="${flavor}" onchange="handleMixSelection(this)" class="w-4 h-4 accent-fege-black">
                <span>${flavor}</span>
            </label>
        `).join("");
        updateMixCounter();
    } else {
        mixSection.classList.add("hidden");
        mixList.innerHTML = "";
    }

    const toppingList = document.getElementById("topping-options-list");
    toppingList.innerHTML = EXTRA_TOPPINGS.map(top => {
        const isTopSoldOut = Boolean(top.soldOut);
        return `
        <label class="flex items-center justify-between ${isTopSoldOut ? 'bg-gray-200 opacity-60 cursor-not-allowed' : 'bg-gray-50 cursor-pointer hover:bg-fege-light'} border-2 border-fege-black px-3.5 py-2.5 rounded-xl transition">
            <div class="flex items-center gap-2.5">
                <input type="checkbox" name="extra_topping" value="${top.id}" ${isTopSoldOut ? 'disabled' : ''} onchange="updateModalSubtotal()" class="w-4 h-4 accent-fege-black">
                <span class="font-bold text-xs sm:text-sm text-fege-black">${top.name}</span>
                ${isTopSoldOut ? '<span class="text-[10px] font-extrabold uppercase bg-red-600 text-white px-1.5 py-0.5 rounded-md">Habis</span>' : ''}
            </div>
            <span class="text-xs font-extrabold text-fege-black">+${formatRupiah(top.price)}</span>
        </label>
        `;
    }).join("");

    updateModalSubtotal();
    const modal = document.getElementById("custom-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("modal-open");
}

function closeCustomModal() {
    const modal = document.getElementById("custom-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    activeModalItem = null;
    const drawer = document.getElementById("cart-drawer");
    if (!drawer || drawer.classList.contains("hidden")) {
        document.body.classList.remove("modal-open");
    }
}

function handleMixSelection(checkbox) {
    const checked = document.querySelectorAll('input[name="mix_flavor"]:checked');
    if (checked.length > 2) {
        checkbox.checked = false;
        showToast("Maksimal pilih 2 varian rasa ya!");
    }
    updateMixCounter();
}

function updateMixCounter() {
    const count = document.querySelectorAll('input[name="mix_flavor"]:checked').length;
    const counter = document.getElementById("mix-counter");
    if (counter) counter.textContent = `${count}/2 dipilih`;
}

function changeModalQty(delta) {
    modalQty = Math.max(1, modalQty + delta);
    document.getElementById("modal-qty").textContent = modalQty;
    updateModalSubtotal();
}

function updateModalSubtotal() {
    if (!activeModalItem) return;
    let toppingTotal = 0;
    document.querySelectorAll('input[name="extra_topping"]:checked').forEach(cb => {
        const topObj = EXTRA_TOPPINGS.find(t => t.id === cb.value);
        if (topObj) toppingTotal += topObj.price;
    });
    const subtotal = (activeModalItem.price + toppingTotal) * modalQty;
    document.getElementById("modal-subtotal").textContent = formatRupiah(subtotal);
}

function confirmAddToCart() {
    if (!activeModalItem) return;

    let selectedMix = [];
    if (activeModalItem.isMix) {
        document.querySelectorAll('input[name="mix_flavor"]:checked').forEach(cb => {
            selectedMix.push(cb.value);
        });
        if (selectedMix.length !== 2) {
            showToast("Silakan pilih tepat 2 varian rasa untuk Mix 2 Rasa!");
            return;
        }
    }

    let selectedToppings = [];
    let toppingCost = 0;
    document.querySelectorAll('input[name="extra_topping"]:checked').forEach(cb => {
        const topObj = EXTRA_TOPPINGS.find(t => t.id === cb.value);
        if (topObj) {
            selectedToppings.push(topObj);
            toppingCost += topObj.price;
        }
    });

    const note = document.getElementById("item-note").value.trim();
    const unitPrice = activeModalItem.price + toppingCost;

    cart.push({
        id: activeModalItem.id,
        name: activeModalItem.name,
        unitPrice: unitPrice,
        qty: modalQty,
        mixFlavors: selectedMix,
        toppings: selectedToppings,
        note: note
    });

    const addedName = activeModalItem.name;
    closeCustomModal();
    updateCartUI();
    showToast(`${addedName} ditambahkan ke keranjang!`);
}

function toggleCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    if (drawer.classList.contains("hidden")) {
        drawer.classList.remove("hidden");
        drawer.classList.add("flex");
        document.body.classList.add("modal-open");
        updateCartUI();
    } else {
        drawer.classList.add("hidden");
        drawer.classList.remove("flex");
        const modal = document.getElementById("custom-modal");
        if (!modal || modal.classList.contains("hidden")) {
            document.body.classList.remove("modal-open");
        }
    }
}

function updateCartItemQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveState();
    updateCartUI();
}

function clearCart() {
    cart = [];
    appliedPromo = null;
    document.getElementById("promo-code-input").value = "";
    document.getElementById("promo-feedback").classList.add("hidden");
    saveState();
    updateCartUI();
    showToast("Keranjang dikosongkan");
}

function setQuickPickup(label) {
    document.getElementById("pickup-time").value = label;
}

function getActivePromoCodes() {
    if (STORE_CONFIG.promoEnabled === false) return [];
    return Object.entries(STORE_CONFIG.promoCodes || {})
        .filter(([, promo]) => promo && promo.active !== false)
        .map(([code]) => code);
}

function applyPromoCode() {
    const code = document.getElementById("promo-code-input").value.trim().toUpperCase();
    const feedback = document.getElementById("promo-feedback");
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

    if (STORE_CONFIG.promoEnabled === false) {
        appliedPromo = null;
        feedback.classList.add("hidden");
        updateCartUI();
        return;
    }

    if (!code) {
        appliedPromo = null;
        feedback.classList.add("hidden");
        updateCartUI();
        return;
    }

    const promo = STORE_CONFIG.promoCodes[code];
    if (!promo) {
        appliedPromo = null;
        feedback.innerHTML = `<i class="fa-solid fa-circle-xmark mr-1"></i> Kode promo tidak valid.`;
        feedback.className = "text-[11px] font-bold text-red-600 block";
        updateCartUI();
        return;
    }

    if (promo.active === false) {
        appliedPromo = null;
        feedback.innerHTML = `<i class="fa-solid fa-circle-xmark mr-1"></i> Kode promo ${code} sedang tidak aktif.`;
        feedback.className = "text-[11px] font-bold text-red-600 block";
        updateCartUI();
        return;
    }

    if (subtotal < promo.minOrder) {
        appliedPromo = null;
        feedback.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1"></i> Minimal belanja ${formatRupiah(promo.minOrder)} untuk kode ${code}.`;
        feedback.className = "text-[11px] font-bold text-amber-700 block";
        updateCartUI();
        return;
    }

    appliedPromo = { code, ...promo };
    feedback.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i> Promo ${code} aktif: ${promo.desc}`;
    feedback.className = "text-[11px] font-bold text-green-700 block";
    updateCartUI();
    showToast(`Kode promo ${code} berhasil diterapkan!`);
}

function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    let discount = 0;

    if (appliedPromo && subtotal >= appliedPromo.minOrder) {
        if (appliedPromo.type === "nominal") {
            discount = appliedPromo.value;
        } else if (appliedPromo.type === "percent") {
            discount = Math.round((subtotal * appliedPromo.value) / 100);
        }
    } else if (appliedPromo && subtotal < appliedPromo.minOrder) {
        appliedPromo = null;
    }

    const finalTotal = Math.max(0, subtotal - discount);
    return { subtotal, discount, finalTotal };
}

function updateCartUI() {
    saveState();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const { subtotal, discount, finalTotal } = calculateTotals();

    document.getElementById("nav-cart-count").textContent = totalItems;
    document.getElementById("float-count").textContent = totalItems;
    document.getElementById("float-total").textContent = formatRupiah(finalTotal);
    document.getElementById("drawer-total-price").textContent = formatRupiah(finalTotal);

    const discountRow = document.getElementById("discount-row");
    if (discount > 0 && appliedPromo) {
        discountRow.classList.remove("hidden");
        document.getElementById("applied-promo-label").textContent = appliedPromo.code;
        document.getElementById("drawer-discount-amount").textContent = "-" + formatRupiah(discount);
    } else {
        discountRow.classList.add("hidden");
    }

    const floatBar = document.getElementById("floating-cart-bar");
    const isAboutVisible = !document.getElementById("page-about").classList.contains("hidden");
    if (totalItems > 0 && !isAboutVisible) {
        floatBar.classList.remove("translate-y-28", "opacity-0", "pointer-events-none");
        floatBar.classList.add("translate-y-0", "opacity-100");
    } else {
        floatBar.classList.add("translate-y-28", "opacity-0", "pointer-events-none");
        floatBar.classList.remove("translate-y-0", "opacity-100");
    }

    const container = document.getElementById("cart-items-container");
    const toolsBar = document.getElementById("cart-tools-bar");
    const promoSection = document.getElementById("promo-section");
    const formSection = document.getElementById("checkout-form-section");
    const footerSection = document.getElementById("cart-footer");

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 px-4">
                <div class="w-16 h-16 bg-fege-light border-2 border-fege-black rounded-2xl flex items-center justify-center text-3xl text-fege-black mx-auto mb-3">
                    <i class="fa-solid fa-cart-shopping"></i>
                </div>
                <p class="font-display font-bold text-lg text-fege-black">Keranjang Masih Kosong</p>
                <p class="text-xs text-gray-600 mt-1">Yuk pilih menu Pisang FeGe favoritmu terlebih dahulu!</p>
            </div>
        `;
        toolsBar.classList.add("hidden");
        promoSection.classList.add("hidden");
        formSection.classList.add("hidden");
        footerSection.classList.add("hidden");
        return;
    }

    toolsBar.classList.remove("hidden");
    document.getElementById("cart-summary-count").textContent = `${totalItems} porsi di keranjang`;

    const activePromos = getActivePromoCodes();
    const promoLabel = document.getElementById("promo-section-label");
    if (activePromos.length > 0) {
        promoSection.classList.remove("hidden");
        if (promoLabel) {
            promoLabel.innerHTML = `Punya Kode Promo? (Coba: <span class="underline">${activePromos[0]}</span>)`;
        }
    } else {
        promoSection.classList.add("hidden");
        appliedPromo = null;
    }

    formSection.classList.remove("hidden");
    footerSection.classList.remove("hidden");

    container.innerHTML = cart.map((item, idx) => {
        const mixText = item.mixFlavors.length > 0 
            ? `<p class="text-xs font-bold text-amber-800 mt-0.5">• Rasa: ${item.mixFlavors.join(" & ")}</p>` 
            : "";
        const toppingText = item.toppings.length > 0 
            ? `<p class="text-xs font-semibold text-gray-700 mt-0.5">+ Extra: ${item.toppings.map(t => t.name).join(", ")}</p>` 
            : "";
        const noteText = item.note 
            ? `<p class="text-[11px] italic text-gray-500 mt-0.5">"Catatan: ${item.note}"</p>` 
            : "";

        return `
            <div class="bg-fege-light/60 border-2 border-fege-black rounded-2xl p-3.5 flex items-start justify-between gap-3">
                <div class="flex-1">
                    <h4 class="font-display font-bold text-base text-fege-black">${item.name}</h4>
                    ${mixText}
                    ${toppingText}
                    ${noteText}
                    <p class="font-extrabold text-sm text-fege-black mt-1.5">${formatRupiah(item.unitPrice * item.qty)}</p>
                </div>
                <div class="flex items-center gap-2 bg-white border-2 border-fege-black rounded-xl p-1 shrink-0">
                    <button onclick="updateCartItemQty(${idx}, -1)" class="w-7 h-7 rounded-lg font-extrabold hover:bg-fege-yellow">-</button>
                    <span class="font-extrabold text-xs w-5 text-center">${item.qty}</span>
                    <button onclick="updateCartItemQty(${idx}, 1)" class="w-7 h-7 bg-fege-black text-fege-yellow rounded-lg font-extrabold">+</button>
                </div>
            </div>
        `;
    }).join("");
}

function updatePaymentInfo() {
    const selected = document.querySelector('input[name="payment_method"]:checked').value;
    const info = STORE_CONFIG.paymentDetails[selected];
    const box = document.getElementById("payment-detail-box");

    let copyBtnHtml = "";
    if (info.copyText) {
        copyBtnHtml = `
            <button type="button" onclick="copyTextToClipboard('${info.copyText}', 'Nomor ${info.copyText} berhasil disalin!')" 
                    class="mt-1 inline-flex items-center gap-1.5 bg-fege-yellow text-fege-black px-2.5 py-1 rounded-lg font-extrabold text-[11px] hover:bg-fege-amber transition">
                <i class="fa-regular fa-copy"></i> Salin Nomor (${info.copyText})
            </button>
        `;
    }

    box.innerHTML = `
        <p class="font-extrabold text-white flex items-center gap-1.5">
            <i class="fa-solid fa-circle-info text-fege-yellow"></i> ${info.title}
        </p>
        <p class="text-gray-200 leading-relaxed">${info.desc}</p>
        ${copyBtnHtml}
    `;
}

function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(successMsg);
        }).catch(() => {
            fallbackCopyText(text, successMsg);
        });
    } else {
        fallbackCopyText(text, successMsg);
    }
}

function fallbackCopyText(text, successMsg) {
    const tempArea = document.createElement("textarea");
    tempArea.value = text;
    tempArea.style.position = "fixed";
    tempArea.style.opacity = "0";
    document.body.appendChild(tempArea);
    tempArea.select();
    document.execCommand("copy");
    document.body.removeChild(tempArea);
    showToast(successMsg);
}

function buildOrderMessage() {
    const custName = document.getElementById("cust-name").value.trim() || "-";
    const pickupTime = document.getElementById("pickup-time").value.trim() || "-";
    const paymentMethod = document.querySelector('input[name="payment_method"]:checked').value;
    const { subtotal, discount, finalTotal } = calculateTotals();

    let itemsText = "";
    cart.forEach((item, index) => {
        const sub = item.unitPrice * item.qty;
        itemsText += `${index + 1}. *${item.name}* (${item.qty}x) — ${formatRupiah(sub)}\n`;
        if (item.mixFlavors.length > 0) {
            itemsText += `   • Pilihan Rasa: ${item.mixFlavors.join(" & ")}\n`;
        }
        if (item.toppings.length > 0) {
            itemsText += `   • Extra Topping: ${item.toppings.map(t => t.name).join(", ")}\n`;
        }
        if (item.note) {
            itemsText += `   • Catatan: ${item.note}\n`;
        }
    });

    let promoLine = "";
    if (discount > 0 && appliedPromo) {
        promoLine = `• Subtotal: ${formatRupiah(subtotal)}\n• Diskon (${appliedPromo.code}): -${formatRupiah(discount)}\n`;
    }

    return `Halo *${STORE_CONFIG.storeName}*! 🍌
Saya mau pesan untuk *AMBIL SENDIRI DI TOKO (Self Pick-Up)*:

*DATA PEMESAN*
• Nama: ${custName}
• Jam Ambil: ${pickupTime}
• Lokasi Toko: ${STORE_CONFIG.address}

*DETAIL PESANAN*
${itemsText}
${promoLine}*TOTAL BAYAR: ${formatRupiah(finalTotal)}*
*Metode Pembayaran:* ${paymentMethod}

Mohon konfirmasi pesanan saya ya Kak, terima kasih! 🙏`;
}

function copyOrderSummary() {
    if (cart.length === 0) return;
    const text = buildOrderMessage();
    copyTextToClipboard(text, "Rincian pesanan berhasil disalin!");
}

function sendWhatsAppOrder() {
    if (cart.length === 0) return;

    if (isOrderingBlocked()) {
        showToast("Maaf, toko sedang tutup. Pemesanan sementara ditutup.");
        return;
    }

    const soldOutItem = cart.find(c => {
        const menuObj = MENU_ITEMS.find(m => m.id === c.id);
        return menuObj && menuObj.soldOut;
    });
    if (soldOutItem) {
        showToast(`Maaf, ${soldOutItem.name} baru saja habis. Silakan hapus dari keranjang.`);
        return;
    }

    const custName = document.getElementById("cust-name").value.trim();
    const pickupTime = document.getElementById("pickup-time").value.trim();

    if (!custName) {
        showToast("Mohon isi Nama Pemesan terlebih dahulu!");
        document.getElementById("cust-name").focus();
        return;
    }
    if (!pickupTime) {
        showToast("Mohon isi Estimasi Jam Pengambilan!");
        document.getElementById("pickup-time").focus();
        return;
    }

    saveState();
    const message = buildOrderMessage();
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
    
    window.open(waUrl, "_blank");
}

// Logika Tombol Back to Top
const backToTopBtn = document.getElementById("back-to-top-btn");

window.addEventListener("scroll", () => {
    if (!backToTopBtn) return;
    if (window.scrollY > 300) {
        backToTopBtn.classList.remove("opacity-0", "translate-y-6", "pointer-events-none");
        backToTopBtn.classList.add("opacity-100", "translate-y-0");
    } else {
        backToTopBtn.classList.add("opacity-0", "translate-y-6", "pointer-events-none");
        backToTopBtn.classList.remove("opacity-100", "translate-y-0");
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
