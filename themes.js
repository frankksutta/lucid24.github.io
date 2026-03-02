// Balanced Themes: Pleasant light themes + High contrast dark themes + Pali column differentiation

// Utility functions for color manipulation
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function adjustBrightness(hex, percent) {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    
    // Adjust brightness: negative percent = darker, positive = lighter
    const factor = 1 + (percent / 100);
    
    const newR = Math.max(0, Math.min(255, Math.round(rgb.r * factor)));
    const newG = Math.max(0, Math.min(255, Math.round(rgb.g * factor)));
    const newB = Math.max(0, Math.min(255, Math.round(rgb.b * factor)));
    
    return rgbToHex(newR, newG, newB);
}

function createPaliBackground(mainBg, shadePercent = -3) {
    // Create a slightly darker/different shade for Pali column
    return adjustBrightness(mainBg, shadePercent);
}

window.themes = {
    'sepia': {
        "--main-bg": "#fbf0d9",
        "--main-text": "#5b4636",
        "--pali-text": "#4a3a2a",
        "--pali-bg": "#f5e8cd", // 3% darker sepia for Pali column
        "--english-text": "#5b4636",
        "--chinese-text": "#8B0000",
        // Pleasant original sepia sidebar colors restored
        "--sidebar-bg": "#efe8d3",
        "--sidebar-text": "#5b4636",
        "--header-bg": "#efe8d3",
        "--header-text": "#5b4636",
        "--link-color": "#856637",
        "--link-visited": "#7d5c2a",
        "--link-hover": "#000000",
        "--button-bg": "#d8c8a9",
        "--button-text": "#5b4636",
        "--button-border": "#b8a889",
        "--hover-bg": "rgba(0,0,0,0.1)",
    },
    'light': {
        "--main-bg": "#ffffff",
        "--main-text": "#000000",
        "--pali-text": "#000000",
        "--pali-bg": "#f7f7f7", // Very subtle gray for Pali column
        "--english-text": "#000000",
        "--chinese-text": "#8B0000",
        // Pleasant original light sidebar colors restored
        "--sidebar-bg": "#f8f8f8",
        "--sidebar-text": "#000000",
        "--header-bg": "#f0f0f0",
        "--header-text": "#000000",
        "--link-color": "#0066cc",
        "--link-visited": "#6600cc",
        "--link-hover": "#004499",
        "--button-bg": "#e0e0e0",
        "--button-text": "#000000",
        "--button-border": "#cccccc",
        "--hover-bg": "rgba(0,0,0,0.05)",
    },
    'cream': {
        "--main-bg": "#fefdf7",
        "--main-text": "#2c2c2c",
        "--pali-text": "#2c2c2c",
        "--pali-bg": "#f8f6f0", // Slightly warmer cream for Pali
        "--english-text": "#2c2c2c",
        "--chinese-text": "#8B0000",
        // Pleasant original cream sidebar colors restored
        "--sidebar-bg": "#f7f6f0",
        "--sidebar-text": "#2c2c2c",
        "--header-bg": "#f7f6f0",
        "--header-text": "#2c2c2c",
        "--link-color": "#8b6914",
        "--link-visited": "#6b4e10",
        "--link-hover": "#2c2c2c",
        "--button-bg": "#ede9d5",
        "--button-text": "#2c2c2c",
        "--button-border": "#d4c5a0",
        "--hover-bg": "rgba(0,0,0,0.08)",
    },
    'tokyo-storm': {
        "--main-bg": "#24283b",
        "--main-text": "#a9b1d6",
        "--pali-text": "#a9b1d6",
        "--pali-bg": "#1f2335", // Darker blue for Pali column
        "--english-text": "#a9b1d6",
        "--chinese-text": "#f7768e",
        // High contrast dark theme sidebar
        "--sidebar-bg": "#1f2335",
        "--sidebar-text": "#c0caf5",
        "--header-bg": "#1f2335",
        "--header-text": "#c0caf5",
        "--link-color": "#7aa2f7",
        "--link-visited": "#bb9af7",
        "--link-hover": "#2ac3de",
        "--button-bg": "#292e42",
        "--button-text": "#c0caf5",
        "--button-border": "#414868",
        "--hover-bg": "rgba(192,202,245,0.15)",
        "--sidebar-header-text": "#ffffff",
        "--sidebar-link-text": "#c0caf5",
        "--sidebar-link-hover": "#ffffff",
        "--sidebar-active-bg": "#414868",
    },
    'dracula': {
        "--main-bg": "#282a36",
        "--main-text": "#f8f8f2",
        "--pali-text": "#f8f8f2",
        "--pali-bg": "#21222C", // Darker purple for Pali column
        "--english-text": "#f8f8f2",
        "--chinese-text": "#ff5555",
        // High contrast dark theme sidebar
        "--sidebar-bg": "#21222C",
        "--sidebar-text": "#f8f8f2",
        "--header-bg": "#21222C",
        "--header-text": "#f8f8f2",
        "--link-color": "#8be9fd",
        "--link-visited": "#ff79c6",
        "--link-hover": "#50fa7b",
        "--button-bg": "#44475a",
        "--button-text": "#f8f8f2",
        "--button-border": "#6272a4",
        "--hover-bg": "rgba(248,248,242,0.1)",
        "--sidebar-header-text": "#ffffff",
        "--sidebar-link-text": "#f8f8f2",
        "--sidebar-link-hover": "#ffffff",
        "--sidebar-active-bg": "#44475a",
    },
    'catppuccin-mocha': {
        "--main-bg": "#1e1e2e",
        "--main-text": "#cdd6f4",
        "--pali-text": "#cdd6f4",
        "--pali-bg": "#181825", // Darker base for Pali column
        "--english-text": "#cdd6f4",
        "--chinese-text": "#f38ba8",
        // High contrast dark theme sidebar
        "--sidebar-bg": "#181825",
        "--sidebar-text": "#cdd6f4",
        "--header-bg": "#181825",
        "--header-text": "#cdd6f4",
        "--link-color": "#89b4fa",
        "--link-visited": "#cba6f7",
        "--link-hover": "#74c7ec",
        "--button-bg": "#313244",
        "--button-text": "#cdd6f4",
        "--button-border": "#6c7086",
        "--hover-bg": "rgba(205,214,244,0.1)",
        "--sidebar-header-text": "#f5e0dc",
        "--sidebar-link-text": "#cdd6f4",
        "--sidebar-link-hover": "#f5e0dc",
        "--sidebar-active-bg": "#313244",
    },
    'material-dark': {
        "--main-bg": "#121212",
        "--main-text": "#ffffff",
        "--pali-text": "#ffffff",
        "--pali-bg": "#0a0a0a", // Darker gray for Pali column
        "--english-text": "#ffffff",
        "--chinese-text": "#f48fb1",
        // High contrast dark theme sidebar
        "--sidebar-bg": "#1e1e1e",
        "--sidebar-text": "#ffffff",
        "--header-bg": "#1e1e1e",
        "--header-text": "#ffffff",
        "--link-color": "#90caf9",
        "--link-visited": "#ce93d8",
        "--link-hover": "#64b5f6",
        "--button-bg": "#2c2c2c",
        "--button-text": "#ffffff",
        "--button-border": "#424242",
        "--hover-bg": "rgba(255,255,255,0.08)",
        "--sidebar-header-text": "#ffffff",
        "--sidebar-link-text": "#ffffff",
        "--sidebar-link-hover": "#ffffff",
        "--sidebar-active-bg": "#424242",
    },
    'github-dark': {
        "--main-bg": "#0d1117",
        "--main-text": "#e6edf3",
        "--pali-text": "#e6edf3",
        "--pali-bg": "#010409", // Darker GitHub bg for Pali column
        "--english-text": "#e6edf3",
        "--chinese-text": "#ff7b72",
        // High contrast dark theme sidebar
        "--sidebar-bg": "#161b22",
        "--sidebar-text": "#e6edf3",
        "--header-bg": "#161b22",
        "--header-text": "#e6edf3",
        "--link-color": "#2f81f7",
        "--link-visited": "#bc8cff",
        "--link-hover": "#58a6ff",
        "--button-bg": "#21262d",
        "--button-text": "#e6edf3",
        "--button-border": "#30363d",
        "--hover-bg": "rgba(230,237,243,0.08)",
        "--sidebar-header-text": "#f0f6fc",
        "--sidebar-link-text": "#e6edf3",
        "--sidebar-link-hover": "#f0f6fc",
        "--sidebar-active-bg": "#21262d",
    }
};

// Enhanced setTheme function
function setTheme(themeName) {
    const theme = window.themes[themeName];
    if (!theme) return false;
    
    const root = document.documentElement;
    
    // Apply all CSS variables
    Object.entries(theme).forEach(([key, value]) => {
        root.style.setProperty(key, value);
    });
    
    // Set data-theme attribute
    root.setAttribute('data-theme', themeName);
    
    // Apply sidebar-specific contrast fixes for dark themes only
    if (['tokyo-storm', 'dracula', 'catppuccin-mocha', 'material-dark', 'github-dark'].includes(themeName)) {
        applySidebarContrastFixes(theme);
    }
    
    // Save to localStorage
    try {
        localStorage.setItem('theme', themeName);
    } catch (e) {
        // Silently handle localStorage errors
    }
    
    return true;
}

function applySidebarContrastFixes(theme) {
    // Apply enhanced contrast for sidebar elements in dark themes only
    const headerElements = document.querySelectorAll('.collapsible-header');
    const linkElements = document.querySelectorAll('.sutta-list a, .samyutta-header, .sutta-group-header');
    
    // Force high contrast colors for headers in dark themes
    headerElements.forEach(el => {
        el.style.color = theme['--sidebar-header-text'] || '#ffffff';
    });
    
    // Force high contrast colors for links in dark themes
    linkElements.forEach(el => {
        el.style.color = theme['--sidebar-link-text'] || theme['--sidebar-text'];
        
        // Remove existing event listeners to prevent duplication
        el.removeEventListener('mouseenter', el._hoverIn);
        el.removeEventListener('mouseleave', el._hoverOut);
        
        // Add hover effect
        el._hoverIn = function() {
            this.style.color = theme['--sidebar-link-hover'] || '#ffffff';
            this.style.backgroundColor = theme['--sidebar-active-bg'] || 'rgba(255,255,255,0.1)';
        };
        
        el._hoverOut = function() {
            this.style.color = theme['--sidebar-link-text'] || theme['--sidebar-text'];
            this.style.backgroundColor = '';
        };
        
        el.addEventListener('mouseenter', el._hoverIn);
        el.addEventListener('mouseleave', el._hoverOut);
    });
}

// Fast getCurrentTheme function
function getCurrentTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr && attr !== 'null') return attr;
    
    try {
        const saved = localStorage.getItem('theme');
        if (saved && saved !== 'null') return saved;
    } catch (e) {
        // Silently handle localStorage errors
    }
    
    return 'sepia';
}

// Immediate initialization
function initTheme() {
    const theme = getCurrentTheme();
    setTheme(theme);
}

// Export functions globally
window.setTheme = setTheme;
window.getCurrentTheme = getCurrentTheme;

// Initialize immediately
initTheme();