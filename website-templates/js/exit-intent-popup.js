/**
 * EXIT INTENT POPUP (from edmond-concrete)
 * Displays popup when user is about to leave the page
 * 
 * USAGE:
 * 1. Include the HTML template at end of <body>
 * 2. Include exit-intent-popup.css
 * 3. Add this script and initialize: new ExitIntentPopup();
 */

class ExitIntentPopup {
  constructor() {
    // Initialize state
    this.hasShownPopup = false;
    this.mouseY = 0;
    this.lastMouseY = 0;
    this.mouseVelocity = 0;
    this.lastMoveTime = Date.now();
    this.isInContactForm = false;
    
    // Get DOM elements
    this.popup = document.getElementById('exit-intent-popup');
    this.closeButton = document.querySelector('.popup-close');
    this.exitIntentForm = document.getElementById('exit-intent-form');
    this.contactForm = document.querySelector('#contact-form');
    
    // Bind methods
    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleMouseLeave = this.handleMouseLeave.bind(this);
    this.handleEscapeKey = this.handleEscapeKey.bind(this);
    this.handleCloseClick = this.handleCloseClick.bind(this);
    this.handleOutsideClick = this.handleOutsideClick.bind(this);
    this.handleFormSubmit = this.handleFormSubmit.bind(this);
    
    // Initialize if elements exist
    if (this.validateElements()) {
      this.initialize();
    }
  }
  
  validateElements() {
    if (!this.popup || !this.closeButton || !this.exitIntentForm) {
      console.error('Exit intent elements missing:', {
        popup: !!this.popup,
        closeButton: !!this.closeButton,
        exitIntentForm: !!this.exitIntentForm
      });
      return false;
    }
    return true;
  }
  
  initialize() {
    // Add event listeners
    document.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', this.handleMouseLeave);
    document.addEventListener('keydown', this.handleEscapeKey);
    this.closeButton.addEventListener('click', this.handleCloseClick);
    this.popup.addEventListener('click', this.handleOutsideClick);
    this.exitIntentForm.addEventListener('submit', this.handleFormSubmit);
    
    // Track contact form interaction if it exists (prevents popup when filling form)
    if (this.contactForm) {
      const formElements = this.contactForm.querySelectorAll('input, select, textarea');
      formElements.forEach(element => {
        element.addEventListener('focus', () => this.isInContactForm = true);
        element.addEventListener('blur', () => {
          setTimeout(() => this.isInContactForm = false, 100);
        });
      });
    }
    
    console.log('Exit intent popup initialized successfully');
  }
  
  handleMouseMove(e) {
    const currentTime = Date.now();
    const timeDelta = currentTime - this.lastMoveTime;
    
    // Update mouse position and calculate velocity
    this.mouseY = e.clientY;
    if (timeDelta > 0) {
      this.mouseVelocity = (this.mouseY - this.lastMouseY) / timeDelta * 100;
    }
    
    this.lastMouseY = this.mouseY;
    this.lastMoveTime = currentTime;
  }
  
  handleMouseLeave(e) {
    // Check if the mouse is actually leaving the viewport through the top
    if (e.clientY <= 0 && !this.hasShownPopup && !this.isInContactForm) {
      // Additional checks for upward movement and position
      const isMovingUp = this.mouseVelocity < -20; // Threshold for upward velocity
      const isNearTop = this.mouseY < window.innerHeight * 0.2;
      
      if (isMovingUp && isNearTop) {
        this.showPopup();
      }
    }
  }
  
  showPopup() {
    if (!this.hasShownPopup) {
      console.log('Showing exit intent popup');
      this.popup.classList.add('active');
      this.hasShownPopup = true;
      
      // Reinitialize Lucide icons for the popup if library is available
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }
  }
  
  hidePopup() {
    console.log('Hiding exit intent popup');
    this.popup.classList.remove('active');
  }
  
  handleEscapeKey(e) {
    if (e.key === 'Escape' && this.popup.classList.contains('active')) {
      this.hidePopup();
    }
  }
  
  handleCloseClick() {
    this.hidePopup();
  }
  
  handleOutsideClick(e) {
    if (e.target === this.popup) {
      this.hidePopup();
    }
  }
  
  handleFormSubmit(e) {
    e.preventDefault();
    const formData = new FormData(this.exitIntentForm);
    
    fetch(this.exitIntentForm.action, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        this.hidePopup();
        alert('Thank you! We will contact you shortly.');
        this.exitIntentForm.reset();
      } else {
        throw new Error('Network response was not ok');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      alert('Sorry, there was an error. Please try again or contact us directly.');
    });
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  new ExitIntentPopup();
});


