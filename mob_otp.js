const otpForm = document.getElementById("otp_form");
const otpInput = document.getElementById("otp_ip");
const otpError = document.getElementById("otp_error");

otpInput.addEventListener("input", () => {
    otpInput.value = otpInput.value.replace(/\D/g, "").slice(0, 6);
    otpError.textContent = otpInput.value.length < 6
        ? `Enter the 6-digit code (${otpInput.value.length}/6).`
        : otpInput.value === "123456"
            ? "Code looks good. Continue to sign in."
            : "That code is incorrect. For this demo, use 123456.";
    otpError.classList.toggle("auth_note_error", Boolean(otpError.textContent));
    otpError.classList.toggle("field_message_success", otpInput.value === "123456");
});

otpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (otpInput.value.length !== 6) {
        otpError.textContent = "Enter the 6-digit verification code.";
        otpError.classList.add("auth_note_error");
        otpInput.focus();
        return;
    }
    if (otpInput.value !== "123456") {
        otpError.textContent = "That verification code is incorrect. Try 123456 for this demo.";
        otpError.classList.add("auth_note_error");
        return;
    }
    otpError.textContent = "";
    window.location.assign(otpForm.action);
});
