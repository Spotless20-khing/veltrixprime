function handleScroll() {
    const mainNav = document.getElementById('mainNav');
    // Adjust threshold to match the height of the hero section (e.g., 100vh or a specific pixel value)
    const heroHeight = document.getElementById('hero-image').offsetHeight;

    if (window.scrollY > heroHeight - 80) { // Subtract header height (80px) for smoother transition
        mainNav.classList.add('scrolled');
    } else {
        mainNav.classList.remove('scrolled');
    }
}

document.addEventListener("DOMContentLoaded", function() {
    // Initialize WOW.js for animations
    new WOW().init();

    // Ensure header starts transparent
    const mainNav = document.getElementById('mainNav');
    mainNav.classList.remove('scrolled'); // Explicitly remove 'scrolled' on load

    // Set up scroll listener for the fixed header
    handleScroll();
    window.addEventListener('scroll', handleScroll);

    // Loader logic
    const loaderWrapper = document.getElementById('loader-wrapper');
    const contentWrapper = document.querySelector('.content-wrapper');

    // Initialize Typed.js for the effect
    const typed = new Typed('#typed-output', {
        strings: ["WELCOME TO VELTRIX PRIME"],
        typeSpeed: 60,
        backSpeed: 30,
        showCursor: true,
        cursorChar: '|',
        loop: false,
        onComplete: (self) => {
            setTimeout(() => {
                // Hide the loader wrapper
                loaderWrapper.classList.add('hidden');
                // Show the content and apply body background
                document.body.classList.add('loaded');
            }, 500); // Wait 0.5 seconds after typing
        }
    });
});

// === NEW WHATSAPP FUNCTION ===
function sendWhatsAppMessage() {
    // 1. Define the recipient's phone number
    const phoneNumber = '233503592429'; 

    // 2. Retrieve values from the form inputs using their IDs
    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    // Basic validation to ensure fields aren't empty
    if (!name || !email || !message) {
        alert("Please fill in all fields (Name, Email, and Message) before sending.");
        return; // Stop the function if validation fails
    }

    // 3. Format the data into a structured message
    // Using encodeURIComponent to make the text safe for a URL (handling spaces, newlines, etc.)
    const formattedMessage = encodeURIComponent(
        `New Inquiry from Website!\n\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}`
    );

    // 4. Construct the final WhatsApp URL
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${formattedMessage}`;

    // 5. Open the URL in a new window/tab
    window.open(whatsappURL, '_blank');
}

// === Back to Top Button Logic ===
document.addEventListener("DOMContentLoaded", function() {
    var backToTopBtn = document.getElementById("backToTopBtn");

    // Function to show/hide the button
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    };
    
    // Smooth scrolling on click
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});