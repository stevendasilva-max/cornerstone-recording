/**
 * BEFORE/AFTER IMAGE SLIDER (from streakerswindow)
 * Interactive drag-to-compare functionality
 * 
 * USAGE:
 * 1. Include the HTML template
 * 2. Include before-after-slider.css
 * 3. Include this script at the end of your page
 * 4. The slider will auto-initialize when DOM is ready
 */

document.addEventListener('DOMContentLoaded', function() {
    function clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    }
    
    document.querySelectorAll('.slider-container').forEach(function(container) {
        var before = container.querySelector('.before-img');
        var after = container.querySelector('.after-img');
        var handle = container.querySelector('.slider-handle');
        var dragging = false;
        var containerRect, width;
        var rafId = null;
        
        // Ensure no transitions for maximum performance
        before.style.transition = 'none';
        after.style.transition = 'none';
        before.style.willChange = 'clip-path';
        after.style.willChange = 'clip-path';
        
        function setSlider(x) {
            var percent = clamp(x / width, 0, 1);
            before.style.clipPath = 'inset(0 ' + ((1 - percent) * 100) + '% 0 0)';
            after.style.clipPath = 'inset(0 0 0 ' + (percent * 100) + '%)';
            handle.style.left = (percent * 100) + '%';
            handle.style.transform = 'translate(-50%, -50%)';
        }
        
        function startDrag(e) {
            dragging = true;
            containerRect = container.getBoundingClientRect();
            width = containerRect.width;
            document.body.style.userSelect = 'none';
            e.preventDefault();
        }
        
        function stopDrag() {
            dragging = false;
            document.body.style.userSelect = '';
        }
        
        function onMove(e) {
            if (!dragging) return;
            
            // Cancel previous frame for maximum responsiveness
            if (rafId) cancelAnimationFrame(rafId);
            
            rafId = requestAnimationFrame(function() {
                var clientX = e.touches ? e.touches[0].clientX : e.clientX;
                var x = clientX - containerRect.left;
                setSlider(x);
            });
        }
        
        // High-performance event listeners
        handle.addEventListener('mousedown', startDrag, { passive: false });
        handle.addEventListener('touchstart', startDrag, { passive: false });
        
        container.addEventListener('mousedown', function(e) {
            if (e.target === handle) return;
            startDrag(e);
            onMove(e);
        }, { passive: false });
        
        container.addEventListener('touchstart', function(e) {
            if (e.target === handle) return;
            startDrag(e);
            onMove(e);
        }, { passive: false });
        
        window.addEventListener('mousemove', onMove, { passive: true });
        window.addEventListener('touchmove', onMove, { passive: false });
        window.addEventListener('mouseup', stopDrag, { passive: true });
        window.addEventListener('touchend', stopDrag, { passive: true });
        
        // Prevent default drag behavior
        handle.addEventListener('dragstart', function(e) { e.preventDefault(); });
        before.addEventListener('dragstart', function(e) { e.preventDefault(); });
        after.addEventListener('dragstart', function(e) { e.preventDefault(); });
        
        // Keyboard accessibility
        handle.addEventListener('keydown', function(e) {
            var step = 0.05; // 5% movement per keypress
            var currentLeft = parseFloat(handle.style.left) || 50;
            var newLeft = currentLeft;
            
            if (e.key === 'ArrowLeft') {
                newLeft = Math.max(0, currentLeft - (step * 100));
                e.preventDefault();
            } else if (e.key === 'ArrowRight') {
                newLeft = Math.min(100, currentLeft + (step * 100));
                e.preventDefault();
            }
            
            if (newLeft !== currentLeft) {
                containerRect = container.getBoundingClientRect();
                width = containerRect.width;
                setSlider((newLeft / 100) * width);
            }
        });
        
        // Initialize at 50%
        containerRect = container.getBoundingClientRect();
        width = containerRect.width;
        setSlider(width / 2);
    });
});


