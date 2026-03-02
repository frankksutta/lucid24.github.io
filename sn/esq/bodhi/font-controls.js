// Font Size, Line Spacing, and Margin Control System - FIXED VERSION
let currentFontSize = 16;
let currentLineSpacing = 1.2; // Using line-height multiplier for better control
let currentMargins = 20;

// Font Size Functions
function adjustFontSize(delta) {
    currentFontSize = Math.max(10, Math.min(24, currentFontSize + delta));
    const mainEl = document.getElementById('main');
    if (mainEl) {
        mainEl.style.fontSize = currentFontSize + 'px';
    }
    const display = document.getElementById('font-size-display');
    if (display) {
        display.textContent = currentFontSize + 'px';
    }
    localStorage.setItem('fontSize', currentFontSize);
    console.log(`Font size adjusted to: ${currentFontSize}px`);
}

function resetFontSize() {
    currentFontSize = 16;
    const mainEl = document.getElementById('main');
    if (mainEl) {
        mainEl.style.fontSize = '16px';
    }
    const display = document.getElementById('font-size-display');
    if (display) {
        display.textContent = '16px';
    }
    localStorage.removeItem('fontSize');
    console.log('Font size reset to default (16px)');
}

function loadSavedFontSize() {
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        const mainEl = document.getElementById('main');
        if (mainEl) {
            mainEl.style.fontSize = currentFontSize + 'px';
        }
        const display = document.getElementById('font-size-display');
        if (display) {
            display.textContent = currentFontSize + 'px';
        }
        console.log(`Loaded saved font size: ${currentFontSize}px`);
    }
}

// Enhanced Line Spacing Functions with better targeting
function adjustLineSpacing(delta) {
    // Using line-height multiplier (0.1 increments) for more precise control
    const increment = delta > 0 ? 0.1 : -0.1;
    currentLineSpacing = Math.max(0.8, Math.min(2.5, currentLineSpacing + increment));
    
    console.log(`Adjusting line spacing to: ${currentLineSpacing}`);
    
    // Apply to main content and all text elements more comprehensively
    const mainEl = document.getElementById('main');
    if (mainEl) {
        // Set on main container
        mainEl.style.lineHeight = currentLineSpacing;
        
        // Apply to all text containers within main
        const textElements = mainEl.querySelectorAll('table, td, th, p, div, span, li, h1, h2, h3, h4, h5, h6');
        textElements.forEach(el => {
            el.style.lineHeight = currentLineSpacing;
        });
        
        console.log(`Applied line spacing ${currentLineSpacing} to ${textElements.length} elements`);
    }
    
    const display = document.getElementById('line-spacing-display');
    if (display) {
        display.textContent = currentLineSpacing.toFixed(1);
    }
    
    localStorage.setItem('lineSpacing', currentLineSpacing);
    console.log(`Line spacing adjusted to: ${currentLineSpacing}`);
}

function resetLineSpacing() {
    currentLineSpacing = 1.2;
    const mainEl = document.getElementById('main');
    if (mainEl) {
        mainEl.style.lineHeight = '1.2';
        // Reset all text elements too
        const textElements = mainEl.querySelectorAll('table, td, th, p, div, span, li, h1, h2, h3, h4, h5, h6');
        textElements.forEach(el => {
            el.style.lineHeight = '1.2';
        });
        console.log(`Reset line spacing for ${textElements.length} elements`);
    }
    const display = document.getElementById('line-spacing-display');
    if (display) {
        display.textContent = '1.2';
    }
    localStorage.removeItem('lineSpacing');
    console.log('Line spacing reset to default (1.2)');
}

function loadSavedLineSpacing() {
    const savedLineSpacing = localStorage.getItem('lineSpacing');
    if (savedLineSpacing) {
        currentLineSpacing = parseFloat(savedLineSpacing);
        const mainEl = document.getElementById('main');
        if (mainEl) {
            mainEl.style.lineHeight = currentLineSpacing;
            // Apply to all text elements
            const textElements = mainEl.querySelectorAll('table, td, th, p, div, span, li, h1, h2, h3, h4, h5, h6');
            textElements.forEach(el => {
                el.style.lineHeight = currentLineSpacing;
            });
            console.log(`Applied saved line spacing ${currentLineSpacing} to ${textElements.length} elements`);
        }
        const display = document.getElementById('line-spacing-display');
        if (display) {
            display.textContent = currentLineSpacing.toFixed(1);
        }
        console.log(`Loaded saved line spacing: ${currentLineSpacing}`);
    }
}

// Margin Functions
function adjustMargins(delta) {
    currentMargins = Math.max(5, Math.min(100, currentMargins + delta));
    const mainEl = document.getElementById('main');
    if (mainEl) {
        mainEl.style.paddingLeft = currentMargins + 'px';
        mainEl.style.paddingRight = currentMargins + 'px';
    }
    const display = document.getElementById('margin-display');
    if (display) {
        display.textContent = currentMargins + 'px';
    }
    localStorage.setItem('margins', currentMargins);
    console.log(`Margins adjusted to: ${currentMargins}px`);
}

function resetMargins() {
    currentMargins = 20;
    const mainEl = document.getElementById('main');
    if (mainEl) {
        mainEl.style.paddingLeft = '20px';
        mainEl.style.paddingRight = '20px';
    }
    const display = document.getElementById('margin-display');
    if (display) {
        display.textContent = '20px';
    }
    localStorage.removeItem('margins');
    console.log('Margins reset to default (20px)');
}

function loadSavedMargins() {
    const savedMargins = localStorage.getItem('margins');
    if (savedMargins) {
        currentMargins = parseInt(savedMargins);
        const mainEl = document.getElementById('main');
        if (mainEl) {
            mainEl.style.paddingLeft = currentMargins + 'px';
            mainEl.style.paddingRight = currentMargins + 'px';
        }
        const display = document.getElementById('margin-display');
        if (display) {
            display.textContent = currentMargins + 'px';
        }
        console.log(`Loaded saved margins: ${currentMargins}px`);
    }
}

// Enhanced initialization with better error handling and debugging
function initializeFontControls() {
    console.log('=== Initializing font, line spacing, and margin controls ===');
    
    // Load saved settings with error handling and a small delay to ensure DOM is ready
    setTimeout(function() {
        try {
            console.log('Loading saved font settings...');
            loadSavedFontSize();
            console.log('Loading saved line spacing...');
            loadSavedLineSpacing();
            console.log('Loading saved margins...');
            loadSavedMargins();
            console.log('✓ Font, line spacing, and margin controls initialized successfully');
        } catch (error) {
            console.error('Error initializing font controls:', error);
            // Fallback to defaults
            currentFontSize = 16;
            currentLineSpacing = 1.2;
            currentMargins = 20;
            console.log('✓ Font controls initialized with defaults due to error');
        }
    }, 300);
}

// Enhanced debugging function to check current state
function debugFontControls() {
    console.log('=== Font Controls Debug Info ===');
    console.log('Current font size:', currentFontSize);
    console.log('Current line spacing:', currentLineSpacing);
    console.log('Current margins:', currentMargins);
    
    const mainEl = document.getElementById('main');
    if (mainEl) {
        console.log('Main element font size:', mainEl.style.fontSize);
        console.log('Main element line height:', mainEl.style.lineHeight);
        console.log('Main element padding:', mainEl.style.paddingLeft, mainEl.style.paddingRight);
    } else {
        console.log('Main element not found!');
    }
    
    const displays = ['font-size-display', 'line-spacing-display', 'margin-display'];
    displays.forEach(id => {
        const el = document.getElementById(id);
        console.log(`${id}:`, el ? el.textContent : 'not found');
    });
    console.log('=== End Debug Info ===');
}

// Make debug function globally available
window.debugFontControls = debugFontControls;