// 1. Системна інформація → localStorage → футер
const deviceInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
};

localStorage.setItem("deviceInfo", JSON.stringify(deviceInfo));
document.getElementById("device-info").textContent =
    deviceInfo.userAgent + " | " + deviceInfo.platform + " | " + deviceInfo.language;

// 2. Привітання за часом
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

let text = "Доброї ночі!";
if (hour >= 5 && hour < 11) {
    text = "Добрий ранок!";
} else if (hour >= 11 && hour < 17) {
    text = "Добрий день!";
} else if (hour >= 17 && hour < 22) {
    text = "Добрий вечір!";
}
greeting.textContent = text;

// 3. Тема
const themeBtn = document.getElementById("theme-btn");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeBtn.textContent = theme === "dark" ? "Світла тема" : "Темна тема";
    localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
const initialTheme = savedTheme || (hour >= 7 && hour < 21 ? "light" : "dark");
applyTheme(initialTheme);

themeBtn.addEventListener("click", function () {
    const isDark = document.body.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
});

// 4. Відгуки — всі
const reviewsList = document.getElementById("reviews-list");

async function loadReviews() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
        const comments = await response.json();

        reviewsList.innerHTML = comments
            .map((comment) => `<p><strong>${comment.name}</strong><br>${comment.email}<br>${comment.body}</p>`)
            .join("");
    } catch (error) {
        reviewsList.textContent = "Не вдалося завантажити відгуки.";
        console.log(error);
    }
}

loadReviews();

// 5. Модальне вікно через 1 хвилину
const modal = document.getElementById("contact-modal");
const closeModal = document.getElementById("close-modal");

setTimeout(function () {
    modal.classList.add("open");
}, 60000);

closeModal.addEventListener("click", function () {
    modal.classList.remove("open");
});

// 6. Валідація форми перед відправкою на Formspree
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {
        event.preventDefault();
        formStatus.textContent = "Заповніть усі поля!";
        formStatus.style.color = "#dc2626";
        return;
    }

    if (!email.includes("@")) {
        event.preventDefault();
        formStatus.textContent = "Некоректний email!";
        formStatus.style.color = "#dc2626";
        return;
    }

    // Валідація пройдена — форма відправляється на Formspree
});