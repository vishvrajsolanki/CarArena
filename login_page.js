const passwordInput = document.getElementById("password_log");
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

const emailInput = document.getElementById("email");
emailInput.addEventListener("beforeinput", (event) => {
    if (event.data && /[^A-Za-z0-9._@]/.test(event.data)) event.preventDefault();
});
emailInput.addEventListener("input", () => {
    emailInput.value = emailInput.value.replace(/[^A-Za-z0-9._@]/g, "");
});

const loginForm = document.getElementById("login_form");
const emailError = document.getElementById("email_error");
const passwordError = document.getElementById("password_error");
const fieldError = (field) => field.validity.valueMissing
    ? `Enter your ${field === emailInput ? "email address" : "password"}.`
    : field.title || "Check this field and try again.";

if (new URLSearchParams(window.location.search).has("registered")) {
    emailError.textContent = "Account created. Sign in with your email and password.";
    emailError.classList.add("field_message_success");
}

for (const [field, message] of [[emailInput, emailError], [passwordInput, passwordError]]) {
    field.addEventListener("input", () => {
        message.textContent = field.validity.valid ? "" : fieldError(field);
        message.classList.toggle("auth_note_error", Boolean(message.textContent));
        message.classList.remove("field_message_success");
    });
}

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalidField = [...loginForm.elements].find((field) => field.willValidate && !field.validity.valid);
    if (invalidField) {
        const message = invalidField === emailInput ? emailError : passwordError;
        message.textContent = fieldError(invalidField);
        message.classList.add("auth_note_error");
        invalidField.focus();
        return;
    }

    const accounts = JSON.parse(localStorage.getItem("carArenaAccounts") || "{}");
    const account = accounts[emailInput.value.trim().toLowerCase()];

    if (!account) {
        emailError.textContent = "No account found for this email address.";
        emailError.classList.add("auth_note_error");
        emailInput.focus();
        return;
    }
    if (account.password !== passwordInput.value) {
        passwordError.textContent = "That password is incorrect. Try again.";
        passwordError.classList.add("auth_note_error");
        passwordInput.focus();
        return;
    }

    window.location.assign(event.currentTarget.action);
});
