document.addEventListener('DOMContentLoaded', function() {
    const menuButton = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    
    // This condition is crucial: it ensures the script doesn't fail if an element isn't found
    if (menuButton && navLinks) { 
        menuButton.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
});