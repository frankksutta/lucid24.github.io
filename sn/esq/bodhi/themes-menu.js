// Fixed Theme Menu System - Instant switching + proper menu closing

function switchToTheme(themeName) {
    // Apply theme immediately using the global theme system
    if (window.themes && window.themes[themeName]) {
        const theme = window.themes[themeName];
        const root = document.documentElement;
        
        // Apply CSS variables immediately
        for (const key in theme) {
            root.style.setProperty(key, theme[key]);
        }
        
        // Set data-theme attribute
        root.setAttribute('data-theme', themeName);
        
        // Save to localStorage
        try {
            localStorage.setItem('theme', themeName);
        } catch (e) {
            // Silently handle localStorage errors
        }
        
        return true;
    }
    return false;
}

function getActiveTheme() {
    const attrTheme = document.documentElement.getAttribute('data-theme');
    if (attrTheme && attrTheme !== 'null' && attrTheme !== '') {
        return attrTheme;
    }
    
    try {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme && savedTheme !== 'null') {
            return savedTheme;
        }
    } catch (e) {
        // Silently handle localStorage errors
    }
    
    return 'sepia';
}

function updateThemeIndicator() {
    const currentTheme = getActiveTheme();
    
    document.querySelectorAll('.theme-item').forEach(item => {
        const indicator = item.querySelector('.active-indicator');
        if (indicator) {
            indicator.remove();
        }
        item.classList.remove('active-theme');
        item.style.fontWeight = 'normal';
        item.style.backgroundColor = '';
    });
    
    const activeThemeItem = document.querySelector(`[data-theme="${currentTheme}"]`);
    if (activeThemeItem) {
        activeThemeItem.classList.add('active-theme');
        activeThemeItem.style.fontWeight = 'bold';
        activeThemeItem.style.backgroundColor = 'var(--hover-bg, #e0e0e0)';
        const indicator = document.createElement('span');
        indicator.className = 'active-indicator';
        indicator.innerHTML = ' ✓';
        indicator.style.color = 'green';
        indicator.style.fontWeight = 'bold';
        activeThemeItem.appendChild(indicator);
    }
}

function closeAllMenusAndSubmenus() {
    // Close main settings menu
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
        settingsMenu.classList.remove('show');
    }
    
    // Close all other menus
    document.querySelectorAll('.menu-content').forEach(menu => {
        menu.classList.remove('show');
    });
    
    // Hide all submenus (including reset preferences)
    hideAllSubmenus();
}

function toggleSettingsMenu() { 
    closeAllMenus('settingsMenu'); 
    const menu = document.getElementById("settingsMenu");
    if (menu) {
        menu.classList.toggle("show");
        if (menu.classList.contains("show")) {
            hideAllSubmenus();
            setTimeout(updateThemeIndicator, 10);
        }
    }
}

function hideAllSubmenus() {
    const submenus = ['themesSubmenu', 'fontSubmenu', 'lineSpacingSubmenu', 'marginsSubmenu', 'resetPreferencesSubmenu'];
    submenus.forEach(id => {
        const submenu = document.getElementById(id);
        if (submenu) {
            submenu.style.display = 'none';
        }
    });
}


function showSubmenu(submenuId) {
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
        settingsMenu.classList.remove('show');
    }
    
    hideAllSubmenus();
    
    const submenu = document.getElementById(submenuId);
    if (submenu) {
        submenu.style.display = 'block';
        
        if (submenuId === 'themesSubmenu') {
            updateThemeIndicator();
        }
    }
}

function toggleThemesSubmenu() {
    showSubmenu('themesSubmenu');
}

function toggleFontSubmenu() {
    showSubmenu('fontSubmenu');
}

function toggleLineSpacingSubmenu() {
    showSubmenu('lineSpacingSubmenu');
}

function toggleMarginsSubmenu() {
    showSubmenu('marginsSubmenu');
}

function setupThemeSystem() {
    const themesSubmenu = document.getElementById('themesSubmenu');
    if (themesSubmenu) {
        themesSubmenu.addEventListener('click', function(e) {
            if (e.target.classList.contains('theme-item')) {
                const themeName = e.target.getAttribute('data-theme');
                
                if (themeName) {
                    // Switch theme instantly
                    switchToTheme(themeName);
                    
                    // Close all menus immediately
                    closeAllMenusAndSubmenus();
                }
            }
        });
    }
}

function setupOutsideClickHandling() {
    document.addEventListener('click', function(event) {
        const target = event.target;
        
        // Don't close if clicking on menu buttons or inside menus
        if (target.matches('.menu-button, .settings-btn') ||
            target.closest('.menu-content') ||
            target.closest('#themesSubmenu') ||
            target.closest('#fontSubmenu') ||
            target.closest('#lineSpacingSubmenu') ||
            target.closest('#marginsSubmenu')) {
            return;
        }
        
        // Close all menus if clicking outside
        closeAllMenusAndSubmenus();
    });
}

function initializeThemeSystem() {
    const themesLink = document.getElementById('themes-menu-link');
    const fontLink = document.getElementById('font-menu-link');
    const lineSpacingLink = document.getElementById('line-spacing-menu-link');
    const marginsLink = document.getElementById('margins-menu-link');
    
    if (themesLink) {
        themesLink.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleThemesSubmenu();
        });
    }
    
    if (fontLink) {
        fontLink.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleFontSubmenu();
        });
    }
    
    if (lineSpacingLink) {
        lineSpacingLink.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleLineSpacingSubmenu();
        });
    }
    
    if (marginsLink) {
        marginsLink.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMarginsSubmenu();
        });
    }
    
    setupOutsideClickHandling();
    
    // Apply saved theme immediately on initialization
    const savedTheme = getActiveTheme();
    switchToTheme(savedTheme);
    setupThemeSystem();
}


// ADD THIS TO THE END OF YOUR themes-menu.js FILE

// Reset Preferences System Functions
function resetAllPreferences() {
    if (confirm('🚨 Reset ALL visual preferences to defaults?\n\nThis will reset:\n• Theme to Sepia\n• Font size to 16px\n• Line spacing to 1.2\n• Margins to 20px\n\nThis cannot be undone.')) {
        
        const scope = getPreferenceScope();
        
        // Reset theme
        if (typeof window.setTheme === 'function') {
            window.setTheme('sepia');
        }
        
        // Reset font size
        if (typeof resetFontSize === 'function') {
            resetFontSize();
        }
        
        // Reset line spacing
        if (typeof resetLineSpacing === 'function') {
            resetLineSpacing();
        }
        
        // Reset margins
        if (typeof resetMargins === 'function') {
            resetMargins();
        }
        
        // Clear localStorage based on scope
        try {
            if (scope === 'global') {
                // Clear global preferences
                localStorage.removeItem('lucid24-global-theme');
                localStorage.removeItem('lucid24-global-fontSize');
                localStorage.removeItem('lucid24-global-lineSpacing');
                localStorage.removeItem('lucid24-global-margins');
            } else {
                // Clear page-specific preferences
                localStorage.removeItem('theme');
                localStorage.removeItem('fontSize');
                localStorage.removeItem('lineSpacing');
                localStorage.removeItem('margins');
            }
        } catch (e) {
            // Handle localStorage errors
        }
        
        // Close menus and show confirmation
        hideAllSubmenus();
        showResetConfirmation('All preferences reset to defaults!');
    }
}

function resetThemeOnly() {
    if (confirm('Reset theme to Sepia?')) {
        if (typeof window.setTheme === 'function') {
            window.setTheme('sepia');
        }
        
        const scope = getPreferenceScope();
        try {
            if (scope === 'global') {
                localStorage.removeItem('lucid24-global-theme');
            } else {
                localStorage.removeItem('theme');
            }
        } catch (e) {}
        
        showResetConfirmation('Theme reset to Sepia!');
    }
}

function resetFontOnly() {
    if (confirm('Reset font size to 16px?')) {
        if (typeof resetFontSize === 'function') {
            resetFontSize();
        }
        
        const scope = getPreferenceScope();
        try {
            if (scope === 'global') {
                localStorage.removeItem('lucid24-global-fontSize');
            } else {
                localStorage.removeItem('fontSize');
            }
        } catch (e) {}
        
        showResetConfirmation('Font size reset to 16px!');
    }
}

function resetSpacingOnly() {
    if (confirm('Reset line spacing to 1.2?')) {
        if (typeof resetLineSpacing === 'function') {
            resetLineSpacing();
        }
        
        const scope = getPreferenceScope();
        try {
            if (scope === 'global') {
                localStorage.removeItem('lucid24-global-lineSpacing');
            } else {
                localStorage.removeItem('lineSpacing');
            }
        } catch (e) {}
        
        showResetConfirmation('Line spacing reset to 1.2!');
    }
}

function resetMarginsOnly() {
    if (confirm('Reset margins to 20px?')) {
        if (typeof resetMargins === 'function') {
            resetMargins();
        }
        
        const scope = getPreferenceScope();
        try {
            if (scope === 'global') {
                localStorage.removeItem('lucid24-global-margins');
            } else {
                localStorage.removeItem('margins');
            }
        } catch (e) {}
        
        showResetConfirmation('Margins reset to 20px!');
    }
}

function getPreferenceScope() {
    const radio = document.querySelector('input[name="prefScope"]:checked');
    return radio ? radio.value : 'page';
}

function showResetConfirmation(message) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="position: fixed; top: 20px; right: 20px; background: #4CAF50; color: white; 
                    padding: 12px 20px; border-radius: 4px; z-index: 10000; font-size: 14px;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
            ✅ ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

function toggleResetPreferencesSubmenu() {
    showSubmenu('resetPreferencesSubmenu');
}

// Enhanced initialization for reset preferences
document.addEventListener('DOMContentLoaded', function() {
    const resetLink = document.getElementById('reset-preferences-link');
    if (resetLink) {
        resetLink.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleResetPreferencesSubmenu();
        });
    }
});

// Update the existing showSubmenu function to handle the new reset menu
const originalShowSubmenu = showSubmenu;
showSubmenu = function(submenuId) {
    originalShowSubmenu(submenuId);
    
    // Special handling for reset preferences menu
    if (submenuId === 'resetPreferencesSubmenu') {
        // No special initialization needed yet
    }
};

