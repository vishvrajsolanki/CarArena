
const contactForm = document.getElementById("contact_form");
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const details = new FormData(contactForm);
    const subject = details.get("subject") || "CarArena website inquiry";
    const body = `Name: ${details.get("name")}\nEmail: ${details.get("email")}\n\n${details.get("message")}`;
    document.getElementById("contact_status").textContent = "Your email draft is opening. Review it and press Send in your email app.";
    window.location.href = `mailto:vishvrajsolanki944@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
