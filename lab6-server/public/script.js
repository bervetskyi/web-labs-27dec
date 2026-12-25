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

// 6. Відправка форми на власний сервер
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        formStatus.textContent = "Заповніть усі обов'язкові поля!";
        formStatus.style.color = "#dc2626";
        return;
    }

    if (!email.includes("@")) {
        formStatus.textContent = "Некоректний email!";
        formStatus.style.color = "#dc2626";
        return;
    }

    if (phone !== "" && !/^[+0-9()\-\s]+$/.test(phone)) {
        formStatus.textContent = "Телефон може містити лише +, цифри, пробіли, ( ) і -";
        formStatus.style.color = "#dc2626";
        return;
    }

    formStatus.textContent = "Надсилання...";
    formStatus.style.color = "#64748b";

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, subject, message, phone }),
        });

        const data = await response.json();

        if (!response.ok) {
            formStatus.textContent = data.error || "Помилка валідації.";
            formStatus.style.color = "#dc2626";
            return;
        }

        formStatus.textContent = data.message || "Повідомлення збережено.";
        formStatus.style.color = "#16a34a";
        contactForm.reset();
    } catch (error) {
        formStatus.textContent = "Не вдалося з'єднатися з сервером.";
        formStatus.style.color = "#dc2626";
        console.log(error);
    }
});