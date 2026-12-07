"use strict";

// Open an animated, accessible profile when a company card is selected.
const brandProfiles = {
    porsche: ["Porsche", "German engineering shaped by motorsport, precision handling and everyday usability.", ["911 GT3 RS", "911 Turbo S"]],
    lamborghini: ["Lamborghini", "An Italian marque known for dramatic design, naturally aspirated heritage and bold supercars.", ["Revuelto", "Aventador SVJ", "Huracan STO"]],
    ferrari: ["Ferrari", "Maranello's racing spirit meets finely crafted road cars built around performance and emotion.", ["SF90 XX", "812 Competizione", "LaFerrari"]],
    buggati: ["Bugatti", "A French marque celebrated for exceptional speed, craftsmanship and grand touring luxury.", ["Chiron Super Sport", "Divo", "Veyron Super Sport"]],
    bmw: ["BMW", "A German performance and luxury brand with a long tradition of driver-focused engineering.", ["i7", "7 Series", "Alpina B7"]],
    rr: ["Rolls-Royce", "Handcrafted British luxury cars defined by quiet refinement, bespoke detail and effortless power.", ["Phantom", "Ghost", "Cullinan"]],
    koenigsegg: ["Koenigsegg", "Independent Swedish hypercar engineering pushing the limits of speed and lightweight technology.", ["Jesko Absolut", "Agera RS", "Regera"]],
    pagani: ["Pagani", "Italian coachbuilding artistry meets advanced materials and limited-run hypercar performance.", ["Utopia", "Huayra BC", "Zonda R"]],
    mclaren: ["McLaren", "British supercars born from a racing mindset, with lightweight construction and sharp dynamics.", ["750S", "P1", "Senna"]],
    maserati: ["Maserati", "Italian grand touring tradition brings distinctive style, sound and performance to every drive.", ["MC20", "GranTurismo", "Quattroporte"]],
    aston: ["Aston Martin", "British sporting elegance pairs handcrafted detail with thrilling grand touring performance.", ["DB12", "DBS", "Vantage"]],
    bentley: ["Bentley", "British craftsmanship and contemporary performance come together in luxurious grand tourers and SUVs.", ["Continental GT", "Flying Spur", "Bentayga"]]
};

const brandDialog = document.getElementById("brand_dialog");
if (brandDialog) {
    const brandLogo = document.getElementById("brand_dialog_logo");
    const closeBrandDialog = () => brandDialog.close();
    document.querySelectorAll("#logo_section > div").forEach((card) => {
        const openProfile = () => {
            const profile = brandProfiles[card.id];
            if (!profile) return;
            const logo = card.querySelector("img");
            document.getElementById("brand_dialog_title").textContent = profile[0];
            document.getElementById("brand_dialog_description").textContent = profile[1];
            document.querySelector(".brand_dialog_label").textContent = "FEATURED IN THE COLLECTION";
            brandLogo.src = logo.src;
            brandLogo.alt = `${profile[0]} logo`;
            document.getElementById("brand_dialog_models").replaceChildren(...profile[2].map((model) => {
                const chip = document.createElement("span");
                chip.textContent = model;
                return chip;
            }));
            const brandAnchor = profile[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            brandDialog.querySelector(".brand_dialog_link").href = `shop_page.html#brand-${brandAnchor}`;
            brandDialog.showModal();
        };
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-haspopup", "dialog");
        card.addEventListener("click", openProfile);
        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProfile();
            }
        });
    });
    brandDialog.querySelector(".brand_dialog_close").addEventListener("click", closeBrandDialog);
    brandDialog.addEventListener("click", (event) => {
        if (event.target === brandDialog) closeBrandDialog();
    });

    document.getElementById("explore_collection")?.addEventListener("click", () => {
        document.getElementById("brand_dialog_title").textContent = "Explore CarArena";
        document.getElementById("brand_dialog_description").textContent = "Browse an enthusiast-curated collection of luxury, sports and hypercars. Choose a car company to learn about its story and featured models, then open the collection to explore every car.";
        brandLogo.removeAttribute("src");
        brandLogo.alt = "";
        document.getElementById("brand_dialog_models").replaceChildren(...["Choose a car company", "Discover featured models", "Explore the full collection"].map((step) => {
            const chip = document.createElement("span");
            chip.textContent = step;
            return chip;
        }));
        document.querySelector(".brand_dialog_label").textContent = "HOW IT WORKS";
        brandDialog.querySelector(".brand_dialog_link").href = "shop_page.html";
        brandDialog.showModal();
    });
}

// Cycle through ten cars from the shop while the hero is in view.
const heroImage = document.getElementById("hero_car_image");
const heroImageLink = heroImage?.closest("a");
const heroStage = document.getElementById("hero_car_stage");
const heroCarName = document.getElementById("hero_car_name");
const heroCarCount = document.getElementById("hero_car_count");
const heroProgress = document.getElementById("hero_car_progress");
const heroToggle = document.getElementById("hero_car_toggle");
const heroSlides = [
    ["Lamborghini Revuelto.webp", "Lamborghini Revuelto"],
    ["Porsche 911 GT3 RS.avif", "Porsche 911 GT3 RS"],
    ["Ferrari SF90 XX.avif", "Ferrari SF90 XX"],
    ["Bugatti Chiron Super Sport.webp", "Bugatti Chiron Super Sport"],
    ["Koenigsegg Jesko Absolut.webp", "Koenigsegg Jesko Absolut"],
    ["Pagani Huayra BC.webp", "Pagani Huayra BC"],
    ["McLaren 750S.webp", "McLaren 750S"],
    ["Rolls-Royce Ghost.webp", "Rolls-Royce Ghost"],
    ["Aston Martin DB12.webp", "Aston Martin DB12"],
    ["Maserati MC20.webp", "Maserati MC20"]
];

if (heroImage && heroStage && heroCarName && heroCarCount && heroProgress && heroToggle) {
    for (let i = heroSlides.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [heroSlides[i], heroSlides[j]] = [heroSlides[j], heroSlides[i]];
    }

    let currentSlide = 0;
    let isInView = false;
    let isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let slideshowTimer;

    const updateSlide = (index, animate = true) => {
        const [src, name] = heroSlides[index];
        const show = () => {
            if (animate) heroImage.classList.add("is-switching");
            window.setTimeout(() => {
                heroImage.src = src;
                heroImage.alt = name;
                const carAnchor = src.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                if (heroImageLink) {
                    heroImageLink.href = `shop_page.html#car-${carAnchor}`;
                    heroImageLink.setAttribute("aria-label", `View ${name} in the shop`);
                }
                heroStage.style.setProperty("--hero-image", `url("${src}")`);
                heroCarName.textContent = name;
                heroCarCount.innerHTML = `${String(index + 1).padStart(2, "0")} <i>/</i> 10`;
                heroProgress.style.width = `${(index + 1) * 10}%`;
                if (animate) heroImage.classList.remove("is-switching");
            }, animate ? 260 : 0);
        };

        if (!animate) return show();
        const preload = new Image();
        preload.onload = show;
        preload.onerror = show;
        preload.src = src;
    };

    const stopSlideshow = () => window.clearInterval(slideshowTimer);
    const startSlideshow = () => {
        stopSlideshow();
        if (!isPaused && isInView) {
            slideshowTimer = window.setInterval(() => {
                currentSlide = (currentSlide + 1) % heroSlides.length;
                updateSlide(currentSlide);
            }, 5000);
        }
    };

    updateSlide(0, false);
    heroToggle.textContent = isPaused ? "Play" : "Pause";
    heroToggle.setAttribute("aria-label", isPaused ? "Play automatic slideshow" : "Pause automatic slideshow");
    heroToggle.addEventListener("click", () => {
        isPaused = !isPaused;
        heroToggle.textContent = isPaused ? "Play" : "Pause";
        heroToggle.setAttribute("aria-label", isPaused ? "Play automatic slideshow" : "Pause automatic slideshow");
        startSlideshow();
    });

    if ("IntersectionObserver" in window) {
        new IntersectionObserver(([entry]) => {
            isInView = entry.isIntersecting;
            startSlideshow();
        }, { threshold: 0.35 }).observe(heroStage);
    } else {
        isInView = true;
        startSlideshow();
    }
}

// Shift the background to match the section currently in view.
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const themeStops = [
    ["#h2_home_page", "#f2f2ef", "theme-companies"],
    ["#luxurious_cars_home_page", "#191b20", "theme-dark"],
    ["#performance_cars_home_page", "#0d0f12", "theme-dark"],
    ["#h2_testimonial_home_page", "#191619", "theme-dark"],
    ["#footer_home_page", "#0a0b0d", "theme-dark"]
].map(([selector, color, theme]) => [document.querySelector(selector), color, theme]).filter(([element]) => element);
const lightThemeStops = [
    ["#h2_home_page", "#e4dac5", "theme-companies"],
    ["#luxurious_cars_home_page", "#eeeae1", "theme-dark"],
    ["#performance_cars_home_page", "#f5f3ee", "theme-dark"],
    ["#h2_testimonial_home_page", "#efede8", "theme-dark"],
    ["#footer_home_page", "#e8e5de", "theme-dark"]
].map(([selector, color, theme]) => [document.querySelector(selector), color, theme]).filter(([element]) => element);

let themeFrame = 0;
function updatePageTheme() {
    cancelAnimationFrame(themeFrame);
    themeFrame = requestAnimationFrame(() => {
        const triggerLine = window.innerHeight * 0.42;
        const lightMode = root.dataset.theme === "light";
        let color = lightMode ? "#f4f2ed" : "#15171c";
        let theme = "theme-dark";
        for (const [element, sectionColor, sectionTheme] of (lightMode ? lightThemeStops : themeStops)) {
            if (element.getBoundingClientRect().top > triggerLine) break;
            color = sectionColor;
            theme = sectionTheme;
        }
        root.style.setProperty("--page-tint", color);
        document.body.style.setProperty("--page-tint", color);
        document.body.style.backgroundColor = color;
        document.body.classList.toggle("theme-companies", theme === "theme-companies");
    });
}

window.addEventListener("scroll", updatePageTheme, { passive: true });
window.addEventListener("resize", updatePageTheme);
document.addEventListener("cararena-theme-change", updatePageTheme);
updatePageTheme();

// Reveal the brand, car, and testimonial cards as they enter the viewport.
const revealItems = document.querySelectorAll(
    "#logo_section > div, #top_cars_home_page img, .testimonial_card_home_page"
);

if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => {
        item.classList.add("home-reveal");
        revealObserver.observe(item);
    });
}

// Make the existing scroll up link glide to the top.
document.querySelectorAll('#scroll_up_home_page a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
});
