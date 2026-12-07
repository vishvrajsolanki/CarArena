const cars = [{"image":"Porsche 911 GT3 RS.avif","brand":"Porsche","name":"911 GT3 RS","power":"518 HP","acceleration":"3.2s","speed":"296","price":"$250,000+"},{"image":"918 Spyder.webp","brand":"Porsche","name":"918 Spyder","power":"887 HP","acceleration":"2.6s","speed":"345","price":"$ 2,500,000+"},{"image":"Porsche 911 Turbo S.webp","brand":"Porsche","name":"911 Turbo S","power":"640 HP","acceleration":"2.6s","speed":"330","price":"$272,650+"},{"image":"Lamborghini Revuelto.webp","brand":"Lamborghini","name":"Revuelto","power":"1,001 HP","acceleration":"2.5s","speed":"350","price":"$608,000+"},{"image":"Lamborghini Aventador SVJ.webp","brand":"Lamborghini","name":"Aventador SVJ","power":"759 HP","acceleration":"2.8s","speed":"350","price":"$1,000,000+"},{"image":"Lamborghini Huracan STO.webp","brand":"Lamborghini","name":"Huracan STO","power":"631 HP","acceleration":"3.0s","speed":"310","price":"$450,000+"},{"image":"Ferrari SF90 XX.avif","brand":"Ferrari","name":"SF90 XX","power":"1,016 HP","acceleration":"2.3s","speed":"320","price":"$2,000,000+"},{"image":"LaFerrari.webp","brand":"Ferrari","name":"LaFerrari","power":"950 HP","acceleration":"2.4s","speed":"350","price":"$5,000,000+"},{"image":"Ferrari 812 Competizione.webp","brand":"Ferrari","name":"812 Competizione","power":"819 HP","acceleration":"2.8s","speed":"340","price":"$1,600,000+"},{"image":"Bugatti Chiron Super Sport.webp","brand":"Bugatti","name":"Chiron Super Sport","power":"1,578 HP","acceleration":"2.4s","speed":"440","price":"$5,500,000+"},{"image":"Bugatti Veyron Super Sport.webp","brand":"Bugatti","name":"Veyron Super Sport","power":"1,200 HP","acceleration":"2.5s","speed":"431","price":"$3,000,000+"},{"image":"Bugatti Divo.webp","brand":"Bugatti","name":"Divo","power":"1,500 HP","acceleration":"2.4s","speed":"380","price":"$10,000,000+"},{"image":"Koenigsegg Jesko Absolut.webp","brand":"Koenigsegg","name":"Jesko Absolut","power":"1,600 HP","acceleration":"2.5s","speed":"480+","price":"$5,500,000+"},{"image":"Koenigsegg Regera.webp","brand":"Koenigsegg","name":"Regera","power":"1,500 HP","acceleration":"2.8s","speed":"400","price":"$4,000,000+"},{"image":"Koenigsegg Agera RS.webp","brand":"Koenigsegg","name":"Agera RS","power":"1,360 HP","acceleration":"2.6s","speed":"447","price":"$7,000,000+"},{"image":"Pagani Huayra BC.webp","brand":"Pagani","name":"Huayra BC","power":"789 HP","acceleration":"2.8s","speed":"370","price":"$5,000,000+"},{"image":"Pagani Zonda R.webp","brand":"Pagani","name":"Zonda R","power":"740 HP","acceleration":"2.7s","speed":"350","price":"$6,500,000+"},{"image":"Pagani Utopia.webp","brand":"Pagani","name":"Utopia","power":"852 HP","acceleration":"3.0s","speed":"354","price":"$3,400,000+"},{"image":"McLaren 750S.webp","brand":"McLaren","name":"750S","power":"740 HP","acceleration":"2.8s","speed":"332","price":"$430,000+"},{"image":"McLaren P1.webp","brand":"McLaren","name":"P1","power":"903 HP","acceleration":"2.8s","speed":"350","price":"$2,500,000+"},{"image":"McLaren Senna.webp","brand":"McLaren","name":"Senna","power":"789 HP","acceleration":"2.8s","speed":"335","price":"$2,000,000+"},{"image":"Rolls-Royce Phantom.webp","brand":"Rolls-Royce","name":"Phantom","power":"563 HP","acceleration":"5.1s","speed":"250","price":"$493,000+"},{"image":"Rolls-Royce Ghost.webp","brand":"Rolls-Royce","name":"Ghost","power":"563 HP","acceleration":"4.8s","speed":"250","price":"$354,000+"},{"image":"Rolls-Royce Cullinan.webp","brand":"Rolls-Royce","name":"Cullinan","power":"563 HP","acceleration":"5.2s","speed":"250","price":"$391,000+"},{"image":"Bentley Flying Spur.webp","brand":"Bentley","name":"Flying Spur","power":"542 HP","acceleration":"4.1s","speed":"318","price":"$214,000+"},{"image":"Bentley Bentayga.webp","brand":"Bentley","name":"Bentayga","power":"542 HP","acceleration":"4.5s","speed":"290","price":"$200,000+"},{"image":"Bentley Continental GT.webp","brand":"Bentley","name":"Continental GT","power":"650 HP","acceleration":"3.6s","speed":"335","price":"$240,000+"},{"image":"BMW 7 Series.webp","brand":"BMW","name":"7 Series","power":"536 HP","acceleration":"4.2s","speed":"250","price":"$96,000+"},{"image":"BMW i7.webp","brand":"BMW","name":"i7","power":"536 HP","acceleration":"4.7s","speed":"240","price":"$105,000+"},{"image":"BMW Alpina B7.webp","brand":"BMW","name":"Alpina B7","power":"600 HP","acceleration":"3.6s","speed":"330","price":"$143,000+"},{"image":"Aston Martin DB12.webp","brand":"Aston Martin","name":"DB12","power":"671 HP","acceleration":"3.6s","speed":"325","price":"$250,000+"},{"image":"Aston Martin DBS.webp","brand":"Aston Martin","name":"DBS 770 Ultimate","power":"759 HP","acceleration":"3.4s","speed":"340","price":"$387,000+"},{"image":"Aston Martin Vantage.webp","brand":"Aston Martin","name":"Vantage","power":"656 HP","acceleration":"3.5s","speed":"325","price":"$191,000+"},{"image":"Maserati GranTurismo.webp","brand":"Maserati","name":"GranTurismo","power":"542 HP","acceleration":"3.5s","speed":"320","price":"$174,000+"},{"image":"Maserati MC20.webp","brand":"Maserati","name":"MC20","power":"621 HP","acceleration":"2.9s","speed":"325","price":"$215,000+"},{"image":"Maserati Quattroporte.webp","brand":"Maserati","name":"Quattroporte","power":"580 HP","acceleration":"4.5s","speed":"326","price":"$140,000+"}];
const dropdowns = [...document.querySelectorAll(".car_dropdown")];
const cards = [...document.querySelectorAll(".comparison_card")];
const loadingTimers = [];
const specs = [
    ["Power", "power"],
    ["0–100 KM/H", "acceleration"],
    ["Top Speed (KM/H)", "speed"],
    ["Starting Price", "price"]
];

function updateCard(index, showLoading = false) {
    const car = cars.find(({ image }) => image === dropdowns[index].value);
    if (!car) return;
    const card = cards[index];
    if (showLoading) {
        window.clearTimeout(loadingTimers[index]);
        card.classList.add("is-loading");
        card.setAttribute("aria-busy", "true");
    }
    const image = card.querySelector(".comparison_image");
    image.src = car.image;
    image.alt = `${car.brand} ${car.name}`;
    card.querySelector(".comparison_car_name").textContent = `${car.brand} ${car.name}`;
    card.querySelector(".comparison_specs_list").replaceChildren(...specs.map(([label, key]) => {
        const item = document.createElement("li");
        const name = document.createElement("span");
        const value = document.createElement("span");
        name.className = "spec_label";
        value.className = "spec_value";
        name.textContent = label;
        value.textContent = key === "speed" ? `${car[key]} KM/H` : car[key];
        item.append(name, value);
        return item;
    }));
    if (showLoading) {
        loadingTimers[index] = window.setTimeout(() => {
            card.classList.remove("is-loading");
            card.removeAttribute("aria-busy");
        }, 550);
    }
    updateDifferences();
}

function updateDifferences() {
    const left = cars.find(({ image }) => image === dropdowns[0].value);
    const right = cars.find(({ image }) => image === dropdowns[1].value);
    if (!left || !right) return;
    const differenceCount = specs.filter(([, key]) => left[key] !== right[key]).length;
    cards.forEach((card) => {
        card.querySelectorAll(".comparison_specs_list li").forEach((row, index) => {
            const key = specs[index]?.[1];
            const differs = key && left[key] !== right[key];
            row.classList.toggle("spec_differs", Boolean(differs));
        });
    });
    document.getElementById("comparison_summary").textContent = `${differenceCount} of ${specs.length} listed specifications differ.`;
    updateRecommendation(left, right);
}

function updateRecommendation(left, right) {
    const metrics = [
        ["power", (car) => Number.parseInt(car.power.replace(/[^\d]/g, ""), 10), true, "More power"],
        ["acceleration", (car) => Number.parseFloat(car.acceleration), false, "Quicker 0–100 KM/H acceleration"],
        ["speed", (car) => Number.parseFloat(car.speed), true, "Higher listed top speed"],
        ["price", (car) => Number.parseInt(car.price.replace(/[^\d]/g, ""), 10), false, "Lower listed starting price"]
    ];
    const advantages = [[], []];
    let scores = [0, 0];
    metrics.forEach(([, value, higherIsBetter, advantage], index) => {
        const leftValue = value(left);
        const rightValue = value(right);
        if (leftValue === rightValue) return;
        const winner = (leftValue > rightValue) === higherIsBetter ? 0 : 1;
        scores[winner]++;
        advantages[winner].push(advantage);
    });
    const winnerIndex = scores[1] > scores[0] ? 1 : 0;
    const winner = winnerIndex ? right : left;
    document.getElementById("recommended_car_name").textContent = `${winner.brand} ${winner.name}`;
    document.getElementById("recommendation_reason").textContent = scores[0] === scores[1]
        ? "The comparison is tied across the listed specs, so both cars are strong picks. This one is shown first as the tie-break."
        : `It leads in ${advantages[winnerIndex].join(" and ")}, based on the specifications shown above.`;
    document.getElementById("recommended_features").replaceChildren(...[
        `Power: ${winner.power}`,
        `0–100 KM/H: ${winner.acceleration}`,
        `Top speed: ${winner.speed} KM/H`,
        `Starting price: ${winner.price}`
    ].map((feature) => Object.assign(document.createElement("li"), { textContent: feature })));
    document.getElementById("recommended_advantages").replaceChildren(...(advantages[winnerIndex].length
        ? advantages[winnerIndex]
        : ["Balanced results across the listed specs"]
    ).map((advantage) => Object.assign(document.createElement("li"), { textContent: advantage })));
}

function addStyledDropdown(dropdown, index) {
    const wrapper = document.createElement("div");
    wrapper.className = "car_select_custom";
    const trigger = document.createElement("button");
    trigger.className = "car_select_trigger";
    trigger.type = "button";
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", `car_options_${index}`);
    trigger.setAttribute("aria-label", `Choose ${index ? "second" : "first"} car to compare`);
    const selectedLabel = document.createElement("span");
    selectedLabel.className = "car_select_selected";
    const caret = document.createElement("span");
    caret.className = "car_select_caret";
    caret.setAttribute("aria-hidden", "true");
    caret.textContent = "⌄";
    trigger.append(selectedLabel, caret);

    const list = document.createElement("div");
    list.className = "car_select_options";
    list.id = `car_options_${index}`;
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", `Cars for comparison ${index + 1}`);
    const options = cars.map((car, optionIndex) => {
        const option = document.createElement("div");
        option.className = "car_select_option";
        option.id = `car_option_${index}_${optionIndex}`;
        option.setAttribute("role", "option");
        option.dataset.value = car.image;
        const brand = document.createElement("span");
        brand.className = "car_select_brand";
        brand.textContent = car.brand;
        const name = document.createElement("span");
        name.className = "car_select_name";
        name.textContent = car.name;
        option.append(brand, name);
        list.append(option);
        return option;
    });

    let activeIndex = 0;
    const selectedIndex = () => options.findIndex((option) => option.dataset.value === dropdown.value);
    function close() {
        wrapper.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        trigger.removeAttribute("aria-activedescendant");
    }
    function open() {
        wrapper.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        activeIndex = Math.max(0, selectedIndex());
        setActive(activeIndex);
    }
    function setActive(nextIndex) {
        activeIndex = (nextIndex + options.length) % options.length;
        options.forEach((option, optionIndex) => option.classList.toggle("is-active", optionIndex === activeIndex));
        trigger.setAttribute("aria-activedescendant", options[activeIndex].id);
        options[activeIndex].scrollIntoView({ block: "nearest" });
    }
    function syncSelection() {
        const selected = cars.find((car) => car.image === dropdown.value) || cars[0];
        selectedLabel.replaceChildren();
        const brand = document.createElement("span");
        brand.className = "car_select_brand";
        brand.textContent = selected.brand;
        const name = document.createElement("span");
        name.className = "car_select_name";
        name.textContent = selected.name;
        selectedLabel.append(brand, name);
        options.forEach((option) => option.setAttribute("aria-selected", String(option.dataset.value === dropdown.value)));
    }
    function choose(optionIndex) {
        dropdown.value = cars[optionIndex].image;
        syncSelection();
        close();
        dropdown.dispatchEvent(new Event("change", { bubbles: true }));
        trigger.focus();
    }

    trigger.addEventListener("click", () => wrapper.classList.contains("is-open") ? close() : open());
    trigger.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!wrapper.classList.contains("is-open")) open();
            else setActive(activeIndex + (event.key === "ArrowDown" ? 1 : -1));
        } else if (event.key === "Home" && wrapper.classList.contains("is-open")) {
            event.preventDefault();
            setActive(0);
        } else if (event.key === "End" && wrapper.classList.contains("is-open")) {
            event.preventDefault();
            setActive(options.length - 1);
        } else if ((event.key === "Enter" || event.key === " ") && wrapper.classList.contains("is-open")) {
            event.preventDefault();
            choose(activeIndex);
        } else if (event.key === "Escape" && wrapper.classList.contains("is-open")) {
            event.preventDefault();
            close();
        }
    });
    options.forEach((option, optionIndex) => option.addEventListener("click", () => choose(optionIndex)));
    document.addEventListener("click", (event) => {
        if (!wrapper.contains(event.target)) close();
    });

    dropdown.hidden = true;
    wrapper.append(trigger, list);
    dropdown.closest(".comparison_selector").append(wrapper);
    syncSelection();
}

const options = cars.map((car) => new Option(`${car.brand} ${car.name}`, car.image));
dropdowns.forEach((dropdown, index) => {
    dropdown.replaceChildren(new Option("Select a Car...", ""), ...options.map((option) => option.cloneNode(true)));
    dropdown.value = index === 0 ? "Porsche 911 GT3 RS.avif" : "Ferrari SF90 XX.avif";
    addStyledDropdown(dropdown, index);
    dropdown.addEventListener("change", () => updateCard(index, true));
    updateCard(index);
});

