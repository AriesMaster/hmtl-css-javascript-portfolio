// Toggle the hamburger menu and update ARIA attributes for accessibility
function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    if (!menu || !icon) return;
    const isOpen = menu.classList.toggle("open");
    icon.classList.toggle("open");
    icon.setAttribute('aria-expanded', isOpen);
}

// Ensure the hamburger icon is keyboard-accessible
const icon = document.querySelector(".hamburger-icon");
if (icon) {
    icon.addEventListener('click', toggleMenu);
    document.querySelectorAll('.menu-links a').forEach(link => link.addEventListener('click', toggleMenu));
    icon.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!e.repeat) toggleMenu();
        }
    });
}

// Custom Cursor Animation
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

// Ensure it only runs if the elements exist on the page
if (cursorDot && cursorOutline) {
    window.addEventListener("mousemove", function (e) {
        const posX = e.clientX;
        const posY = e.clientY;

        // The dot instantly follows the cursor
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // The outline has a smooth trailing animation
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });


    // Add visual interaction when hovering over clickable elements
    document.addEventListener("mouseover", (e) => {
        if (e.target.closest('a, button, .icon, .hamburger-icon')) {
            cursorOutline.classList.add('hovering');
            cursorDot.classList.add('hovering');
        }
    });

    document.addEventListener("mouseout", (e) => {
        if (e.target.closest('a, button, .icon, .hamburger-icon')) {
            cursorOutline.classList.remove('hovering');
            cursorDot.classList.remove('hovering');
        }
    });
}

// Terminal Typewriter Effect
const typewriterElement = document.getElementById('typewriter');
if (typewriterElement) {
    const text = "> Hello, I'm Thabo Mavundza";
    let index = 0;
    
    typewriterElement.innerHTML = '';
    
    function typeWriterWithCursor() {
        if (index < text.length) {
            typewriterElement.innerHTML = text.substring(0, index + 1) + '<span class="blinking-cursor">_</span>';
            index++;
            setTimeout(typeWriterWithCursor, Math.random() * 50 + 50); // Speed randomness feels more human
        }
    }
    
    setTimeout(typeWriterWithCursor, 500); // initial startup delay
}
