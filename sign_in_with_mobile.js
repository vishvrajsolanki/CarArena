const mobileForm = document.getElementById("mobile_signin_form");
const mobileInput = document.getElementById("mo_no");
const mobileError = document.getElementById("mobile_error");

mobileInput.addEventListener("input", () => {
    mobileInput.value = mobileInput.value.replace(/\D/g, "").slice(0, 10);
    mobileError.textContent = mobileInput.value.length === 10 ? "" : `Enter 10 digits (${mobileInput.value.length}/10).`;
    mobileError.classList.toggle("auth_note_error", Boolean(mobileError.textContent));
});

mobileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!mobileInput.validity.valid) {
        mobileError.textContent = "Enter a valid 10-digit mobile number.";
        mobileError.classList.add("auth_note_error");
        mobileInput.focus();
        return;
    }

    const accounts = JSON.parse(localStorage.getItem("carArenaAccounts") || "{}");
    const isRegistered = Object.values(accounts).some((account) => account.mobile === mobileInput.value);
    if (!isRegistered) {
        mobileError.textContent = "This mobile number is not linked to an account. Check it or create an account.";
        mobileError.classList.add("auth_note_error");
        return;
    }

    window.location.assign(`mob_otp.html?mobile=${encodeURIComponent(mobileInput.value)}`);
});
