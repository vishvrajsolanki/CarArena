

const categoryButtons = [...document.querySelectorAll(".category_button_shop_page")];
const brandButtons = [...document.querySelectorAll(".brand_button_shop_page")];
const carSearch = document.getElementById("carSearch");
const carSuggestions = document.getElementById("car_search_suggestions");
const noResults = document.getElementById("shop_no_results");
const resultCount = document.getElementById("shop_result_count");
const carSections = [...document.querySelectorAll(".collection_shop_page")];
const carDetailsDialog = document.getElementById("car_detail_dialog");
const carImageViewer = document.getElementById("car_image_viewer");
const purchaseDialog = document.getElementById("purchase_dialog");
const carDetailImage = document.getElementById("car_detail_image");
const carGalleryThumbnails = document.getElementById("car_gallery_thumbnails");
const carGalleryCredit = document.getElementById("car_gallery_credit");
const carGalleryPrevious = document.getElementById("car_gallery_previous");
const carGalleryNext = document.getElementById("car_gallery_next");
let activeCarPhotos = [];
let activeCarPhotoIndex = 0;
let selectedPurchaseCar = null;
let selectedCategory = "All Cars";
let selectedBrand = "All";
const filterSelects = ["body_filter", "fuel_filter", "transmission_filter"].map((id) => document.getElementById(id));
const priceMin = document.getElementById("price_min");
const priceMax = document.getElementById("price_max");
const filterData = new Map();

function showCarPhoto(index) {
    if (!activeCarPhotos.length) return;
    activeCarPhotoIndex = (index + activeCarPhotos.length) % activeCarPhotos.length;
    const photo = activeCarPhotos[activeCarPhotoIndex];
    const carName = document.getElementById("car_detail_title").textContent;
    const brand = document.getElementById("car_detail_brand").textContent;
    const displayedPhotoSrc = photo.src;
    carDetailImage.onerror = () => {
        if (carDetailImage.src !== displayedPhotoSrc) return;
        const failedIndex = activeCarPhotos.findIndex((item) => item.src === displayedPhotoSrc);
        if (failedIndex <= 0) return;
        activeCarPhotos.splice(failedIndex, 1);
        showCarPhoto(Math.min(failedIndex, activeCarPhotos.length - 1));
    };
    carDetailImage.src = photo.src;
    carDetailImage.alt = `${brand} ${carName} - ${photo.view}`;
    carGalleryPrevious.hidden = activeCarPhotos.length < 2;
    carGalleryNext.hidden = activeCarPhotos.length < 2;
    carGalleryThumbnails.replaceChildren(...activeCarPhotos.map((item, itemIndex) => {
        const button = document.createElement("button");
        button.className = "car_gallery_thumbnail";
        button.type = "button";
        button.setAttribute("aria-label", `${item.view} photo of ${brand} ${carName}`);
        button.setAttribute("aria-pressed", String(itemIndex === activeCarPhotoIndex));
        const thumbnail = document.createElement("img");
        thumbnail.src = item.src;
        thumbnail.alt = "";
        thumbnail.loading = "lazy";
        thumbnail.addEventListener("error", () => button.remove(), { once: true });
        const label = document.createElement("span");
        label.textContent = item.view;
        button.append(thumbnail, label);
        button.addEventListener("click", () => showCarPhoto(itemIndex));
        return button;
    }));

    carGalleryCredit.replaceChildren();
    if (photo.source) {
        const source = document.createElement("a");
        source.href = photo.source;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = `Photo by ${photo.credit || "Commons contributor"}`;
        const license = document.createElement("a");
        license.href = photo.licenseUrl || photo.source;
        license.target = "_blank";
        license.rel = "noopener noreferrer";
        license.textContent = photo.license || "View license";
        carGalleryCredit.append(source, document.createTextNode(" · "), license);
    } else {
        carGalleryCredit.textContent = `${activeCarPhotoIndex + 1} of ${activeCarPhotos.length} photos`;
    }
}

// Factory specification details are keyed by the image used on each listing.
const vehicleSpecs = {
    "Porsche 911 GT3 RS.avif": { body: "Coupe", fuel: "Gasoline", engine: "4.0L naturally aspirated flat-six", transmission: "7-speed PDK dual-clutch", drive: "Rear-wheel drive" },
    "918 Spyder.webp": { body: "Roadster", fuel: "Plug-in hybrid", engine: "4.6L naturally aspirated V8 + 2 electric motors", transmission: "7-speed PDK dual-clutch", drive: "All-wheel drive" },
    "Porsche 911 Turbo S.webp": { body: "Coupe", fuel: "Gasoline", engine: "3.8L twin-turbo flat-six", transmission: "8-speed PDK dual-clutch", drive: "All-wheel drive" },
    "Lamborghini Revuelto.webp": { body: "Coupe", fuel: "Plug-in hybrid", engine: "6.5L naturally aspirated V12 + 3 electric motors", transmission: "8-speed dual-clutch", drive: "All-wheel drive" },
    "Lamborghini Aventador SVJ.webp": { body: "Coupe", fuel: "Gasoline", engine: "6.5L naturally aspirated V12", transmission: "7-speed ISR automated manual", drive: "All-wheel drive" },
    "Lamborghini Huracan STO.webp": { body: "Coupe", fuel: "Gasoline", engine: "5.2L naturally aspirated V10", transmission: "7-speed LDF dual-clutch", drive: "Rear-wheel drive" },
    "Ferrari SF90 XX.avif": { body: "Coupe", fuel: "Plug-in hybrid", engine: "4.0L twin-turbo V8 + 3 electric motors", transmission: "8-speed dual-clutch", drive: "All-wheel drive" },
    "LaFerrari.webp": { body: "Coupe", fuel: "Hybrid", engine: "6.3L naturally aspirated V12 + electric motor", transmission: "7-speed dual-clutch", drive: "Rear-wheel drive" },
    "Ferrari 812 Competizione.webp": { body: "Coupe", fuel: "Gasoline", engine: "6.5L naturally aspirated V12", transmission: "7-speed dual-clutch", drive: "Rear-wheel drive" },
    "Bugatti Chiron Super Sport.webp": { body: "Coupe", fuel: "Gasoline", engine: "8.0L quad-turbo W16", transmission: "7-speed dual-clutch", drive: "All-wheel drive" },
    "Bugatti Veyron Super Sport.webp": { body: "Coupe", fuel: "Gasoline", engine: "8.0L quad-turbo W16", transmission: "7-speed dual-clutch", drive: "All-wheel drive" },
    "Bugatti Divo.webp": { body: "Coupe", fuel: "Gasoline", engine: "8.0L quad-turbo W16", transmission: "7-speed dual-clutch", drive: "All-wheel drive" },
    "Koenigsegg Jesko Absolut.webp": { body: "Coupe", fuel: "Gasoline / E85 flex-fuel", engine: "5.0L twin-turbo V8", transmission: "9-speed Light Speed Transmission (multi-clutch)", drive: "Rear-wheel drive" },
    "Koenigsegg Regera.webp": { body: "Coupe", fuel: "Hybrid", engine: "5.0L twin-turbo V8 + 3 electric motors", transmission: "Koenigsegg Direct Drive (single-speed)", drive: "Rear-wheel drive" },
    "Koenigsegg Agera RS.webp": { body: "Coupe", fuel: "Gasoline / E85 flex-fuel", engine: "5.0L twin-turbo V8", transmission: "7-speed paddle-shift transmission", drive: "Rear-wheel drive" },
    "Pagani Huayra BC.webp": { body: "Coupe", fuel: "Gasoline", engine: "6.0L twin-turbo V12", transmission: "7-speed automated manual", drive: "Rear-wheel drive" },
    "Pagani Zonda R.webp": { body: "Track-only coupe", fuel: "Gasoline", engine: "6.0L naturally aspirated V12", transmission: "6-speed sequential automated manual", drive: "Rear-wheel drive" },
    "Pagani Utopia.webp": { body: "Coupe", fuel: "Gasoline", engine: "6.0L twin-turbo V12", transmission: "7-speed manual or automated manual (factory option)", drive: "Rear-wheel drive" },
    "McLaren 750S.webp": { body: "Coupe", fuel: "Gasoline", engine: "4.0L twin-turbo V8", transmission: "7-speed SSG dual-clutch", drive: "Rear-wheel drive" },
    "McLaren P1.webp": { body: "Coupe", fuel: "Plug-in hybrid", engine: "3.8L twin-turbo V8 + electric motor", transmission: "7-speed SSG dual-clutch", drive: "Rear-wheel drive" },
    "McLaren Senna.webp": { body: "Coupe", fuel: "Gasoline", engine: "4.0L twin-turbo V8", transmission: "7-speed SSG dual-clutch", drive: "Rear-wheel drive" },
    "Rolls-Royce Phantom.webp": { body: "Sedan", fuel: "Gasoline", engine: "6.75L twin-turbo V12", transmission: "8-speed automatic", drive: "Rear-wheel drive" },
    "Rolls-Royce Ghost.webp": { body: "Sedan", fuel: "Gasoline", engine: "6.75L twin-turbo V12", transmission: "8-speed automatic", drive: "All-wheel drive" },
    "Rolls-Royce Cullinan.webp": { body: "SUV", fuel: "Gasoline", engine: "6.75L twin-turbo V12", transmission: "8-speed automatic", drive: "All-wheel drive" },
    "Bentley Flying Spur.webp": { body: "Sedan", fuel: "Gasoline", engine: "4.0L twin-turbo V8", transmission: "8-speed dual-clutch automatic", drive: "All-wheel drive" },
    "Bentley Bentayga.webp": { body: "SUV", fuel: "Gasoline", engine: "4.0L twin-turbo V8", transmission: "8-speed automatic", drive: "All-wheel drive" },
    "Bentley Continental GT.webp": { body: "Coupe", fuel: "Gasoline", engine: "6.0L twin-turbo W12", transmission: "8-speed dual-clutch automatic", drive: "All-wheel drive" },
    "BMW 7 Series.webp": { body: "Sedan", fuel: "Gasoline", engine: "4.4L twin-turbo V8 (760i xDrive configuration)", transmission: "8-speed Steptronic automatic", drive: "All-wheel drive" },
    "BMW i7.webp": { body: "Sedan", fuel: "Battery electric", engine: "Dual electric motors (xDrive60 configuration)", transmission: "Single-speed fixed-ratio", drive: "All-wheel drive" },
    "BMW Alpina B7.webp": { body: "Sedan", fuel: "Gasoline", engine: "4.4L twin-turbo V8", transmission: "8-speed automatic", drive: "All-wheel drive" },
    "Aston Martin DB12.webp": { body: "Coupe", fuel: "Gasoline", engine: "4.0L twin-turbo V8", transmission: "8-speed automatic", drive: "Rear-wheel drive" },
    "Aston Martin DBS.webp": { body: "Coupe", fuel: "Gasoline", engine: "5.2L twin-turbo V12 (DBS 770 Ultimate)", transmission: "8-speed automatic", drive: "Rear-wheel drive" },
    "Aston Martin Vantage.webp": { body: "Coupe", fuel: "Gasoline", engine: "4.0L twin-turbo V8", transmission: "8-speed automatic", drive: "Rear-wheel drive" },
    "Maserati GranTurismo.webp": { body: "Coupe", fuel: "Gasoline", engine: "3.0L twin-turbo V6 (Trofeo configuration)", transmission: "8-speed automatic", drive: "All-wheel drive" },
    "Maserati MC20.webp": { body: "Coupe", fuel: "Gasoline", engine: "3.0L twin-turbo Nettuno V6", transmission: "8-speed dual-clutch", drive: "Rear-wheel drive" },
    "Maserati Quattroporte.webp": { body: "Sedan", fuel: "Gasoline", engine: "3.8L twin-turbo V8 (Trofeo configuration)", transmission: "8-speed automatic", drive: "Rear-wheel drive" }
};

function carFilters(card) {
    const brand = card.querySelector(".car_brand_shop_page").textContent.trim();
    const specs = vehicleSpecs[card.querySelector(".car_img_shop_page").getAttribute("src")];
    const price = Number(card.querySelector(".car_price_shop_page").textContent.replace(/[^\d.]/g, "")) || 0;
    return { ...specs, brand, price };
}

document.querySelectorAll(".car_card_shop_page").forEach((card) => {
    filterData.set(card, carFilters(card));
    card.querySelector(".car_img_shop_page").loading = "lazy";
});
filterSelects.forEach((select) => {
    const key = select.id === "body_filter" ? "body" : select.id === "fuel_filter" ? "fuel" : "transmission";
    [...new Set([...filterData.values()].map((car) => car[key]))].sort().forEach((value) => select.add(new Option(value, value)));
    select.addEventListener("change", filterCars);
});
priceMin.addEventListener("input", filterCars);
priceMax.addEventListener("input", filterCars);

document.querySelectorAll(".car_card_shop_page").forEach((card) => {
    const actions = document.createElement("div");
    actions.className = "car_actions_shop_page";
    const explore = card.querySelector(".explore_button_shop_page");
    const buy = document.createElement("button");
    buy.className = "buy_button_shop_page";
    buy.type = "button";
    buy.textContent = "BUY";
    buy.setAttribute("aria-label", `Buy ${card.querySelector(".car_brand_shop_page").textContent} ${card.querySelector(".car_name_shop_page").textContent}`);
    const favorite = document.createElement("button");
    favorite.className = "favorite_button_shop_page";
    favorite.type = "button";
    const car = {
        id: `${card.querySelector(".car_brand_shop_page").textContent.trim()}-${card.querySelector(".car_name_shop_page").textContent.trim()}`,
        brand: card.querySelector(".car_brand_shop_page").textContent.trim(),
        name: card.querySelector(".car_name_shop_page").textContent.trim(),
        image: card.querySelector(".car_img_shop_page").getAttribute("src"),
        price: card.querySelector(".car_price_shop_page").textContent.trim()
    };
    const storageKey = "carArenaFavorites";
    const readFavorites = () => {
        try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); }
        catch { return []; }
    };
    const updateFavoriteButton = () => {
        const saved = readFavorites().some((item) => item.id === car.id);
        favorite.textContent = saved ? "♥ Saved" : "♡ Favourite";
        favorite.setAttribute("aria-pressed", String(saved));
        favorite.setAttribute("aria-label", `${saved ? "Remove" : "Add"} ${car.brand} ${car.name} ${saved ? "from" : "to"} favourites`);
    };
    favorite.addEventListener("click", () => {
        const favorites = readFavorites();
        const existing = favorites.findIndex((item) => item.id === car.id);
        if (existing >= 0) favorites.splice(existing, 1);
        else favorites.push(car);
        localStorage.setItem(storageKey, JSON.stringify(favorites));
        updateFavoriteButton();
    });
    updateFavoriteButton();
    if (explore) actions.append(explore);
    actions.append(favorite);
    actions.append(buy);
    card.querySelector(".car_bottom_shop_page").append(actions);
});

carSuggestions.replaceChildren(...[...new Set([...document.querySelectorAll(".car_card_shop_page")].map((card) => {
    const brand = card.querySelector(".car_brand_shop_page").textContent.trim();
    const model = card.querySelector(".car_name_shop_page").textContent.trim();
    return `${brand} ${model}`;
}))].map((name) => {
    const option = document.createElement("option");
    option.value = name;
    return option;
}));

function filterCars() {
    const query = carSearch.value.trim().toLowerCase().replace(/\s+/g, " ");
    const min = Number(priceMin.value) || 0;
    const max = priceMax.value === "" ? Infinity : Number(priceMax.value);
    let visibleCars = 0;

    carSections.forEach((section) => {
        const category = section.querySelector(".category_heading_shop_page p")?.textContent.trim().toLowerCase() || "";
        const categoryMatches = selectedCategory === "All Cars" || category === selectedCategory.toLowerCase();
        let sectionCars = 0;

        section.querySelectorAll(".subcategory_heading_shop_page").forEach((heading) => {
            const grid = heading.nextElementSibling;
            if (!grid?.classList.contains("car_grid_shop_page")) return;
            const brand = heading.querySelector("h3")?.textContent.trim() || "";
            const brandMatches = selectedBrand === "All" || brand.toLowerCase() === selectedBrand.toLowerCase();
            let groupCars = 0;

            grid.querySelectorAll(".car_card_shop_page").forEach((card) => {
                const cardText = [".car_brand_shop_page", ".car_name_shop_page", ".car_description_shop_page"]
                    .map((selector) => card.querySelector(selector)?.textContent || "")
                    .join(" ").toLowerCase().replace(/\s+/g, " ");
                const filters = filterData.get(card);
                const [body, fuel, transmission] = filterSelects.map((select) => select.value);
                const matches = categoryMatches && brandMatches && cardText.includes(query)
                    && (!body || filters.body === body) && (!fuel || filters.fuel === fuel)
                    && (!transmission || filters.transmission === transmission)
                    && filters.price >= min && filters.price <= max;
                card.hidden = !matches;
                if (matches) groupCars++;
            });

            heading.hidden = groupCars === 0;
            grid.hidden = groupCars === 0;
            sectionCars += groupCars;
        });

        section.hidden = sectionCars === 0;
        visibleCars += sectionCars;
    });

    noResults.hidden = visibleCars > 0;
    resultCount.textContent = min > max ? "Minimum price must be lower than maximum price." : `${visibleCars} ${visibleCars === 1 ? "car" : "cars"} shown`;
}

function setActiveButton(buttons, selected) {
    buttons.forEach((button) => {
        const active = button.textContent.trim().toLowerCase() === selected.toLowerCase();
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });
}

categoryButtons.forEach((button) => button.addEventListener("click", () => {
    selectedCategory = button.textContent.trim();
    setActiveButton(categoryButtons, selectedCategory);
    filterCars();
}));

brandButtons.forEach((button) => button.addEventListener("click", () => {
    selectedBrand = button.textContent.trim();
    setActiveButton(brandButtons, selectedBrand);
    filterCars();
}));

carSearch.addEventListener("input", filterCars);
document.getElementById("reset_filters").addEventListener("click", () => {
    carSearch.value = "";
    filterSelects.forEach((select) => { select.value = ""; });
    priceMin.value = "";
    priceMax.value = "";
    selectedCategory = "All Cars";
    selectedBrand = "All";
    setActiveButton(categoryButtons, selectedCategory);
    setActiveButton(brandButtons, selectedBrand);
    filterCars();
});
setActiveButton(categoryButtons, selectedCategory);
setActiveButton(brandButtons, selectedBrand);
filterCars();

document.addEventListener("click", (event) => {
    const buy = event.target.closest(".buy_button_shop_page");
    if (buy) {
        const card = buy.closest(".car_card_shop_page");
        const image = card.querySelector(".car_img_shop_page");
        selectedPurchaseCar = {
            id: card.id || image.getAttribute("src"),
            brand: card.querySelector(".car_brand_shop_page").textContent.trim(),
            name: card.querySelector(".car_name_shop_page").textContent.trim(),
            image: image.getAttribute("src"),
            price: card.querySelector(".car_price_shop_page").textContent.trim()
        };
        document.getElementById("purchase_brand").textContent = selectedPurchaseCar.brand;
        document.getElementById("purchase_title").textContent = selectedPurchaseCar.name;
        document.getElementById("purchase_price").textContent = selectedPurchaseCar.price;
        document.getElementById("call_booking_form").hidden = true;
        purchaseDialog.showModal();
        return;
    }
    const explore = event.target.closest(".explore_button_shop_page");
    if (!explore) return;
    event.preventDefault();
    const card = explore.closest(".car_card_shop_page");
    const image = card.querySelector(".car_img_shop_page");
    document.getElementById("car_detail_brand").textContent = card.querySelector(".car_brand_shop_page").textContent;
    document.getElementById("car_detail_title").textContent = card.querySelector(".car_name_shop_page").textContent;
    document.getElementById("car_detail_description").textContent = card.querySelector(".car_description_shop_page").textContent;
    const listingPhoto = { src: image.getAttribute("src"), view: "Listing photo" };
    const extraPhotos = window.carGalleryPhotos?.[listingPhoto.src] || [];
    activeCarPhotos = [listingPhoto, ...extraPhotos.filter((photo) => photo.src !== listingPhoto.src)];
    showCarPhoto(0);
    document.getElementById("car_detail_performance").replaceChildren(...Array.from(card.querySelector(".car_specs_shop_page").children, (spec) => spec.cloneNode(true)));
    const details = filterData.get(card);
    const detailSpecs = document.getElementById("car_detail_specs");
    detailSpecs.replaceChildren();
    [["Body style", details.body], ["Powertrain", details.fuel], ["Engine", details.engine], ["Transmission", details.transmission], ["Drivetrain", details.drive]].forEach(([label, value]) => {
        const spec = document.createElement("div");
        spec.className = "detail_extra_spec";
        const valueElement = document.createElement("strong");
        const labelElement = document.createElement("span");
        valueElement.textContent = value;
        labelElement.textContent = label;
        spec.append(valueElement, labelElement);
        detailSpecs.append(spec);
    });
    document.getElementById("car_detail_price").textContent = card.querySelector(".car_price_shop_page").textContent;
    carDetailsDialog.showModal();
});

document.getElementById("purchase_online").addEventListener("click", () => {
    const form = document.getElementById("call_booking_form");
    form.hidden = false;
    document.getElementById("booking_name").focus();
});

const bookingTime = document.getElementById("booking_time");
bookingTime.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);

document.getElementById("call_booking_form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selectedPurchaseCar || !event.currentTarget.reportValidity()) return;
    const details = new FormData(event.currentTarget);
    const subject = `One-on-one call request: ${selectedPurchaseCar.brand} ${selectedPurchaseCar.name}`;
    const body = [
        `Car: ${selectedPurchaseCar.brand} ${selectedPurchaseCar.name}`,
        `Listed price: ${selectedPurchaseCar.price}`,
        `Name: ${details.get("name")}`,
        `Phone: ${details.get("phone")}`,
        `Preferred call time: ${details.get("time")}`
    ].join("\n");
    window.location.href = `mailto:vishvrajsolanki944@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

purchaseDialog.querySelector(".purchase_close").addEventListener("click", () => purchaseDialog.close());
purchaseDialog.addEventListener("click", (event) => {
    if (event.target === purchaseDialog) purchaseDialog.close();
});

carDetailsDialog.querySelector(".car_detail_close").addEventListener("click", () => carDetailsDialog.close());
carDetailsDialog.addEventListener("click", (event) => {
    if (event.target === carDetailsDialog) carDetailsDialog.close();
});

carGalleryPrevious.addEventListener("click", () => showCarPhoto(activeCarPhotoIndex - 1));
carGalleryNext.addEventListener("click", () => showCarPhoto(activeCarPhotoIndex + 1));
carDetailsDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && activeCarPhotos.length > 1) showCarPhoto(activeCarPhotoIndex - 1);
    if (event.key === "ArrowRight" && activeCarPhotos.length > 1) showCarPhoto(activeCarPhotoIndex + 1);
});

document.getElementById("car_image_zoom").addEventListener("click", () => {
    const image = carDetailImage;
    document.getElementById("car_image_viewer_image").src = image.src;
    document.getElementById("car_image_viewer_image").alt = image.alt;
    carImageViewer.showModal();
});
carImageViewer.querySelector(".car_detail_close").addEventListener("click", () => carImageViewer.close());
carImageViewer.addEventListener("click", (event) => { if (event.target === carImageViewer) carImageViewer.close(); });

