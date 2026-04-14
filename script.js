const dynamicText = document.querySelector(".dynamic-text");

const words = [
    "Web Developer",
    "Programmer",
    "Student",
    "Frontend Learner"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
        dynamicText.textContent = currentWord.substring(0, charIndex++);
    } else {
        dynamicText.textContent = currentWord.substring(0, charIndex--);
    }

    if (!isDeleting && charIndex === currentWord.length + 1) {
        isDeleting = true;
        setTimeout(typeEffect, 1000);
        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, isDeleting ? 80 : 150);
}

typeEffect();