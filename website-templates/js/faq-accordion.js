/**
 * FAQ ACCORDION (from premier-pressure-washing)
 * Simple, accessible accordion for FAQ sections
 * 
 * USAGE:
 * 1. Include the HTML template
 * 2. Include faq-accordion.css
 * 3. Include this script at the end of your page
 * 4. The accordion will auto-initialize when DOM is ready
 */

document.addEventListener('DOMContentLoaded', function() {
    const headers = document.querySelectorAll('.accordion-header');
    
    headers.forEach(header => {
        header.addEventListener('click', function() {
            // Check if this item is currently open
            const isOpen = this.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
            });
            
            document.querySelectorAll('.accordion-body').forEach(body => {
                body.style.maxHeight = null;
            });
            
            // If the clicked item wasn't open, open it
            if (!isOpen) {
                this.classList.add('active');
                const body = this.nextElementSibling;
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });
});


