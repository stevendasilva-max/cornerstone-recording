/**
 * MOBILE HAMBURGER MENU (standardized from multiple sites)
 * Clean, accessible mobile navigation
 * 
 * USAGE:
 * 1. Include the HTML template in your header
 * 2. Include mobile-hamburger-menu.css
 * 3. Include this script at the end of your page
 * 4. Auto-initializes when DOM is ready
 */

document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const menuOverlay = document.querySelector('.menu-overlay');
    const closeBtn = document.querySelector('.mobile-menu-close');
    const navLinks = document.querySelectorAll('.mobile-nav-links a');
    
    if (!mobileMenuToggle || !mobileNav || !menuOverlay) {
        console.log('Mobile menu elements not found - skipping initialization');
        return;
    }
    
    // Open menu
    function openMenu() {
        mobileNav.classList.add('active');
        menuOverlay.classList.add('active');
        mobileMenuToggle.classList.add('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
    }
    
    // Close menu
    function closeMenu() {
        mobileNav.classList.remove('active');
        menuOverlay.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    }
    
    // Toggle menu on hamburger click
    mobileMenuToggle.addEventListener('click', function() {
        if (mobileNav.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    // Close on overlay click
    menuOverlay.addEventListener('click', closeMenu);
    
    // Close on close button click
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMenu);
    }
    
    // Close when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            closeMenu();
        }
    });
});


