document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById("lang-toggle");
    let currentLang = "en";

    const elements = document.querySelectorAll("[data-en]");

    function switchLanguage(lang) {
        elements.forEach(el => {
            el.textContent = el.getAttribute(`data-${lang}`);
        });
        document.documentElement.lang = lang;
    }

    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "ta" : "en";
        switchLanguage(currentLang);
    });

    switchLanguage(currentLang);
});

