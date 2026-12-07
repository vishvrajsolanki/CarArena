const passwordInput = document.getElementById("password_sign_up_main");
const passwordToggle = document.getElementById("toggle_password");

passwordToggle.addEventListener("click", () => {
    const isVisible = passwordInput.type === "password";
    passwordInput.type = isVisible ? "text" : "password";
    passwordToggle.textContent = isVisible ? "Hide" : "Show";
    passwordToggle.setAttribute("aria-label", `${isVisible ? "Hide" : "Show"} password`);
    passwordToggle.setAttribute("aria-pressed", String(isVisible));
});

passwordInput.addEventListener("beforeinput", (event) => {
    if (event.data && /[^A-Za-z0-9_]/.test(event.data)) event.preventDefault();
});
passwordInput.addEventListener("input", () => {
    passwordInput.value = passwordInput.value.replace(/[^A-Za-z0-9_]/g, "");
});

const emailInput = document.getElementById("email_sign_up_main");
emailInput.addEventListener("beforeinput", (event) => {
    if (event.data && /[^A-Za-z0-9._@]/.test(event.data)) event.preventDefault();
});
emailInput.addEventListener("input", () => {
    emailInput.value = emailInput.value.replace(/[^A-Za-z0-9._@]/g, "");
});

const signupForm = document.getElementById("signup_form");
const nameInput = document.getElementById("username_sign_up_main");
const mobileInput = document.getElementById("mobile_sign_up_main");
const signupErrors = new Map([
    [nameInput, document.getElementById("name_error")],
    [emailInput, document.getElementById("signup_email_error")],
    [mobileInput, document.getElementById("signup_mobile_error")],
    [passwordInput, document.getElementById("signup_password_error")]
]);
const fieldError = (field) => field.validity.valueMissing
    ? `Enter your ${field.labels[0]?.textContent.toLowerCase() || "details"}.`
    : field.title || "Check this field and try again.";

for (const [field, message] of signupErrors) {
    field.addEventListener("input", () => {
        message.textContent = field.validity.valid ? "" : fieldError(field);
        message.classList.toggle("auth_note_error", Boolean(message.textContent));
    });
}

signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalidField = [...signupForm.elements].find((field) => field.willValidate && !field.validity.valid);
    if (invalidField) {
        const message = signupErrors.get(invalidField);
        message.textContent = fieldError(invalidField);
        message.classList.add("auth_note_error");
        invalidField.focus();
        return;
    }

    const email = emailInput.value.trim().toLowerCase();
    const accounts = JSON.parse(localStorage.getItem("carArenaAccounts") || "{}");
    if (accounts[email]) {
        const message = signupErrors.get(emailInput);
        message.textContent = "An account with this email already exists. Please sign in.";
        message.classList.add("auth_note_error");
        return;
    }

    accounts[email] = {
        name: nameInput.value.trim(),
        mobile: mobileInput.value,
        password: passwordInput.value
    };
    localStorage.setItem("carArenaAccounts", JSON.stringify(accounts));
    window.location.assign("login_page.html?registered=1");
});
