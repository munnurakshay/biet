document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach(el => {
        scrollObserver.observe(el);
    });
});

// --- Dynamic Typing Effect ---
    const typingTextElement = document.querySelector(".typing-text");
    
    // The words you want to type out
    const wordsArray = ["Innovators.", "Developers.", "Leaders.", "Creators."];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = wordsArray[wordIndex];
        
        if (isDeleting) {
            // Remove a character
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Add a character
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        // Default typing speed
        let typingSpeed = 100;

        if (isDeleting) {
            typingSpeed /= 2; // Delete faster than typing
        }

        // If word is fully typed, pause before deleting
        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // Wait 2 seconds
            isDeleting = true;
        } 
        // If word is fully deleted, move to next word
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % wordsArray.length; // Loop back to start
            typingSpeed = 500; // Pause before typing new word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start the typing effect
    if(typingTextElement) {
        setTimeout(typeEffect, 1000); // Start after 1 second delay
    }