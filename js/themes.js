console.log('🚀 Loading FIXED working navigation system...');

// Immediate theme fallback
(function() {
    const fallbackTheme = {
        "--main-bg": "#fbf0d9", "--main-text": "#5b4636", "--pali-text": "#4a3a2a",
        "--english-text": "#5b4636", "--chinese-text": "#8B0000", "--header-bg": "#efe8d3",
        "--header-text": "#5b4636", "--button-bg": "#d8c8a9", "--button-text": "#5b4636",
        "--button-border": "#b8a889"
    };
    
    Object.entries(fallbackTheme).forEach(([key, value]) => {
        document.documentElement.style.setProperty(key, value);
    });
    
    try {
        const savedTheme = localStorage.getItem('theme') || 'sepia';
        document.documentElement.setAttribute('data-theme', savedTheme);
    } catch (e) {}
})();

// =============================================================================
// FIXED SIDEBAR COLLAPSE/EXPAND FUNCTIONALITY - NO JQUERY
// =============================================================================

function toggleVagga(header) {
    console.log('🔄 Toggling vagga:', header.textContent);
    
    const content = header.nextElementSibling;
    const isActive = header.classList.contains('active');
    
    console.log('Content element:', content);
    console.log('Current display:', window.getComputedStyle(content).display);
    console.log('Is active:', isActive);
    
    if (isActive) {
        // Close this vagga
        header.classList.remove('active');
        content.classList.remove('active');
        content.style.display = 'none';
        console.log('✅ Vagga closed');
    } else {
        // Open this vagga
        header.classList.add('active');
        content.classList.add('active');
        content.style.display = 'block';
        
        // FORCE the sutta-list to be visible
        const suttaList = content.querySelector('.sutta-list');
        if (suttaList) {
            suttaList.style.display = 'block';
            console.log('🔧 Forced sutta-list to display: block');
        }
        
        console.log('✅ Vagga opened');
        console.log('New display:', window.getComputedStyle(content).display);
    }
}

// =============================================================================
// Side TOC (details/summary) helpers - stable sidebar TOC system
// =============================================================================
function sideTocExpandAll() {
    const sidebar = document.getElementById('mySidebar');
    if (!sidebar) return;
    sidebar.querySelectorAll('details.side-toc-group').forEach(d => { d.open = true; });
}

function sideTocCollapseAll() {
    const sidebar = document.getElementById('mySidebar');
    if (!sidebar) return;
    sidebar.querySelectorAll('details.side-toc-group').forEach(d => { d.open = false; });
}

function expandAll() {
    console.log('📖 Expanding all vaggas');
    const headers = document.querySelectorAll('.collapsible-header');
    const contents = document.querySelectorAll('.collapsible-content');
    
    headers.forEach(header => header.classList.add('active'));
    contents.forEach(content => {
        content.classList.add('active');
        content.style.display = 'block';
        
        // FORCE all sutta-lists to be visible
        const suttaList = content.querySelector('.sutta-list');
        if (suttaList) {
            suttaList.style.display = 'block';
        }
    });
    console.log('✅ All vaggas expanded');
}

function collapseAll() {
    console.log('📕 Collapsing all vaggas');
    const headers = document.querySelectorAll('.collapsible-header');
    const contents = document.querySelectorAll('.collapsible-content');
    
    headers.forEach(header => header.classList.remove('active'));
    contents.forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none';
    });
    console.log('✅ All vaggas collapsed');
}

// =============================================================================
// COMPLETE FUNCTION DEFINITIONS - All functions needed for the HTML to work
// =============================================================================

// Global variables
let currentFontSize = 16;
let currentLineSpacing = 1.2;
let currentMargins = 20;

// Navigation functions
function toggleNav() {
    console.log('🍔 Hamburger clicked');
    const sb = document.getElementById("mySidebar");
    const main = document.getElementById("main");
    const sticky = document.querySelector("div.sticky");
    
    if (sb && main) {
        const isOpen = sb.style.width === "300px";
        const newWidth = isOpen ? "0px" : "300px";
        
        sb.style.width = newWidth;
        main.style.marginLeft = newWidth;
        if (sticky) sticky.style.marginLeft = newWidth;
        
        console.log(`Sidebar ${isOpen ? 'closed' : 'opened'}`);
    }
}

function closeNav() { 
    const sb = document.getElementById("mySidebar");
    const main = document.getElementById("main");
    const sticky = document.querySelector("div.sticky");
    
    if (sb && main) {
        sb.style.width = "0"; 
        main.style.marginLeft = "0"; 
        if (sticky) sticky.style.marginLeft = "0";
    }
}

function openNav() {
    const sb = document.getElementById("mySidebar");
    const main = document.getElementById("main");
    const sticky = document.querySelector("div.sticky");
    if (sb && main) {
        sb.style.width = "300px";
        main.style.marginLeft = "300px";
        if (sticky) sticky.style.marginLeft = "300px";
    }
}


function load_sutta(sutta) { 
    window.location.hash = sutta; 
}

// Menu control functions
function closeAllMenus(except) {
    const menus = ['langMenu', 'settingsMenu'];
    const submenus = ['themesSubmenu', 'fontSizeSubmenu', 'fontFamilySubmenu', 'lineSpacingSubmenu', 'marginsSubmenu', 'resetPreferencesSubmenu'];
    
    menus.forEach(menuId => {
        if (menuId !== except) {
            const menu = document.getElementById(menuId);
            if (menu) {
                menu.classList.remove('show');
                menu.style.display = 'none';
            }
        }
    });
    
    submenus.forEach(submenuId => {
        const submenu = document.getElementById(submenuId);
        if (submenu) submenu.style.display = 'none';
    });
}

function toggleLangMenu() {
    console.log('🌐 Language menu clicked');
    closeAllMenus('langMenu');
    const menu = document.getElementById("langMenu");
    if (menu) {
        const isVisible = menu.classList.contains('show') || menu.style.display === 'block';
        if (isVisible) {
            menu.classList.remove('show');
            menu.style.display = 'none';
        } else {
            menu.classList.add('show');
            menu.style.display = 'block';
        }
        console.log('Language menu toggled:', !isVisible);
    }
}

function toggleSettingsMenu() {
    console.log('⚙️ Settings menu clicked');
    closeAllMenus('settingsMenu');
    const menu = document.getElementById("settingsMenu");
    if (menu) {
        const isVisible = menu.classList.contains('show') || menu.style.display === 'block';
        if (isVisible) {
            menu.classList.remove('show');
            menu.style.display = 'none';
        } else {
            menu.classList.add('show');
            menu.style.display = 'block';
        }
        console.log('Settings menu toggled:', !isVisible);
    }
}

// Language control functions
function showAllLangs() {
    document.body.classList.remove('hide-pali', 'hide-english', 'hide-chinese');
    closeAllMenus();
    console.log('Showing all languages');
}

function showPaliEng() {
    document.body.classList.add('hide-chinese');
    document.body.classList.remove('hide-pali', 'hide-english');
    closeAllMenus();
    console.log('Showing Pali + English');
}

function showPaliChi() {
    document.body.classList.add('hide-english');
    document.body.classList.remove('hide-pali', 'hide-chinese');
    closeAllMenus();
    console.log('Showing Pali + Chinese');
}

function showEngChi() {
    document.body.classList.add('hide-pali');
    document.body.classList.remove('hide-english', 'hide-chinese');
    closeAllMenus();
    console.log('Showing English + Chinese');
}

function showPali() {
    document.body.classList.add('hide-english', 'hide-chinese');
    document.body.classList.remove('hide-pali');
    closeAllMenus();
    console.log('Showing Pali only');
}

function showEnglish() {
    document.body.classList.add('hide-pali', 'hide-chinese');
    document.body.classList.remove('hide-english');
    closeAllMenus();
    console.log('Showing English only');
}

function showChinese() {
    document.body.classList.add('hide-pali', 'hide-english');
    document.body.classList.remove('hide-chinese');
    closeAllMenus();
    console.log('Showing Chinese only');
}

// Submenu functions
function hideAllSubmenus() {
    closeAllMenus();
}

function showSubmenu(submenuId) {
    console.log('📋 Opening submenu:', submenuId);
    
    // Close settings menu
    const settingsMenu = document.getElementById('settingsMenu');
    if (settingsMenu) {
        settingsMenu.classList.remove('show');
        settingsMenu.style.display = 'none';
    }
    
    // Close all submenus first
    closeAllMenus();
    
    // Show requested submenu
    const submenu = document.getElementById(submenuId);
    if (submenu) {
        submenu.style.display = 'block';
        console.log('Submenu opened:', submenuId);
    }
}

// Font/spacing controls
function adjustFontSize(delta) {
    currentFontSize = Math.max(10, Math.min(24, currentFontSize + delta));
    const mainEl = document.getElementById('main');
    if (mainEl) mainEl.style.fontSize = currentFontSize + 'px';
    
    const display = document.getElementById('font-size-display');
    if (display) display.textContent = currentFontSize + 'px';
    
    try { localStorage.setItem('fontSize', currentFontSize); } catch (e) {}
    console.log('Font size:', currentFontSize + 'px');
}

function resetFontSize() {
    currentFontSize = 16;
    const mainEl = document.getElementById('main');
    if (mainEl) mainEl.style.fontSize = '16px';
    
    const display = document.getElementById('font-size-display');
    if (display) display.textContent = '16px';
    
    try { localStorage.removeItem('fontSize'); } catch (e) {}
}

function adjustLineSpacing(delta) {
    currentLineSpacing = Math.max(0.8, Math.min(2.0, currentLineSpacing + (delta * 0.1)));
    const mainEl = document.getElementById('main');
    if (mainEl) mainEl.style.lineHeight = currentLineSpacing;
    
    const display = document.getElementById('line-spacing-display');
    if (display) display.textContent = currentLineSpacing.toFixed(1);
    
    try { localStorage.setItem('lineSpacing', currentLineSpacing); } catch (e) {}
}

function resetLineSpacing() {
    currentLineSpacing = 1.2;
    const mainEl = document.getElementById('main');
    if (mainEl) mainEl.style.lineHeight = '1.2';
    
    const display = document.getElementById('line-spacing-display');
    if (display) display.textContent = '1.2';
    
    try { localStorage.removeItem('lineSpacing'); } catch (e) {}
}

function adjustMargins(delta) {
    currentMargins = Math.max(5, Math.min(50, currentMargins + delta));
    const mainEl = document.getElementById('main');
    if (mainEl) {
        mainEl.style.paddingLeft = currentMargins + 'px';
        mainEl.style.paddingRight = currentMargins + 'px';
    }
    
    const display = document.getElementById('margin-display');
    if (display) display.textContent = currentMargins + 'px';
    
    try { localStorage.setItem('margins', currentMargins); } catch (e) {}
}

function resetMargins() {
    currentMargins = 20;
    const mainEl = document.getElementById('main');
    if (mainEl) {
        mainEl.style.paddingLeft = '20px';
        mainEl.style.paddingRight = '20px';
    }
    
    const display = document.getElementById('margin-display');
    if (display) display.textContent = '20px';
    
    try { localStorage.removeItem('margins'); } catch (e) {}
}

// Font family functions - ACTUALLY IMPLEMENTED
function updatePaliFont(fontKey) { 
    console.log('updatePaliFont:', fontKey);
    const paliElements = document.querySelectorAll('.pali-col, .pali-text');
    let fontFamily = '';
    
    switch(fontKey) {
        case 'times': fontFamily = '"Times New Roman", serif'; break;
        case 'georgia': fontFamily = 'Georgia, serif'; break;
        case 'garamond': fontFamily = 'Garamond, serif'; break;
        case 'palatino': fontFamily = '"Palatino Linotype", Palatino, serif'; break;
        case 'bookantiqua': fontFamily = '"Book Antiqua", serif'; break;
        case 'liberation': fontFamily = '"Liberation Serif", serif'; break;
        default: fontFamily = ''; break;
    }
    
    paliElements.forEach(el => {
        if (fontFamily) {
            el.style.fontFamily = fontFamily;
        } else {
            el.style.fontFamily = '';
        }
    });
    
    try { localStorage.setItem('paliFont', fontKey); } catch(e) {}
}

function updateEnglishFont(fontKey) { 
    console.log('updateEnglishFont:', fontKey);
    const englishElements = document.querySelectorAll('.eng-col, .english-text');
    let fontFamily = '';
    
    switch(fontKey) {
        case 'arial': fontFamily = 'Arial, sans-serif'; break;
        case 'helvetica': fontFamily = 'Helvetica, sans-serif'; break;
        case 'verdana': fontFamily = 'Verdana, sans-serif'; break;
        case 'tahoma': fontFamily = 'Tahoma, sans-serif'; break;
        case 'trebuchet': fontFamily = '"Trebuchet MS", sans-serif'; break;
        case 'opensans': fontFamily = '"Open Sans", sans-serif'; break;
        case 'lato': fontFamily = 'Lato, sans-serif'; break;
        case 'roboto': fontFamily = 'Roboto, sans-serif'; break;
        case 'times': fontFamily = '"Times New Roman", serif'; break;
        case 'georgia': fontFamily = 'Georgia, serif'; break;
        case 'cambria': fontFamily = 'Cambria, serif'; break;
        default: fontFamily = ''; break;
    }
    
    englishElements.forEach(el => {
        if (fontFamily) {
            el.style.fontFamily = fontFamily;
        } else {
            el.style.fontFamily = '';
        }
    });
    
    try { localStorage.setItem('englishFont', fontKey); } catch(e) {}
}

function updateChineseFont(fontKey) { 
    console.log('updateChineseFont:', fontKey);
    const chineseElements = document.querySelectorAll('.chinese-col, .chinese-text');
    let fontFamily = '';
    
    switch(fontKey) {
        case 'default-traditional': fontFamily = '"Microsoft YaHei", "SimSun", serif'; break;
        case 'default-simplified': fontFamily = '"SimHei", "Microsoft YaHei", sans-serif'; break;
        case 'mingti': fontFamily = '"MingLiU", "PMingLiU", serif'; break;
        case 'kaiti': fontFamily = '"KaiTi", "DFKai-SB", serif'; break;
        case 'yahei': fontFamily = '"Microsoft YaHei", sans-serif'; break;
        case 'simhei': fontFamily = 'SimHei, sans-serif'; break;
        case 'simsun': fontFamily = 'SimSun, serif'; break;
        case 'pingfang': fontFamily = '"PingFang SC", "PingFang TC", sans-serif'; break;
        case 'noto': fontFamily = '"Noto Sans CJK SC", "Noto Sans CJK TC", sans-serif'; break;
        default: fontFamily = '"Microsoft YaHei", "SimSun", serif'; break;
    }
    
    chineseElements.forEach(el => {
        el.style.fontFamily = fontFamily;
    });
    
    try { localStorage.setItem('chineseFont', fontKey); } catch(e) {}
}

function updateChineseScript(scriptType) { 
    console.log('updateChineseScript:', scriptType);
    // This would typically change the content, but for now just log it
    try { localStorage.setItem('chineseScript', scriptType); } catch(e) {}
}

function resetAllFontFamilies() { 
    console.log('resetAllFontFamilies called');
    
    // Reset all font selects to default
    const paliSelect = document.getElementById('pali-font-select');
    const englishSelect = document.getElementById('english-font-select');
    const chineseSelect = document.getElementById('chinese-font-select');
    
    if (paliSelect) {
        paliSelect.value = 'default';
        updatePaliFont('default');
    }
    if (englishSelect) {
        englishSelect.value = 'default';
        updateEnglishFont('default');
    }
    if (chineseSelect) {
        chineseSelect.value = 'default-traditional';
        updateChineseFont('default-traditional');
    }
    
    // Clear localStorage
    try { 
        localStorage.removeItem('paliFont');
        localStorage.removeItem('englishFont');
        localStorage.removeItem('chineseFont');
        localStorage.removeItem('chineseScript');
    } catch(e) {}
    
    console.log('All font families reset to defaults');
}

// Reset functions
function resetAllPreferences() {
    if (confirm('Reset all preferences to defaults?')) {
        if (window.setTheme) { window.setTheme('sepia'); } else {
            document.documentElement.setAttribute('data-theme', 'sepia');
            try { localStorage.setItem('theme', 'sepia'); } catch(e) {}
        }
        resetFontSize();
        resetLineSpacing();
        resetMargins();
        console.log('All preferences reset');
    }
}

function resetThemeOnly() {
    if (confirm('Reset theme to Sepia?')) {
        if (window.setTheme) { window.setTheme('sepia'); } else {
            document.documentElement.setAttribute('data-theme', 'sepia');
            try { localStorage.setItem('theme', 'sepia'); } catch(e) {}
        }
    }
}

function resetFontOnly() { if (confirm('Reset font size to 16px?')) resetFontSize(); }
function resetSpacingOnly() { if (confirm('Reset line spacing to 1.2?')) resetLineSpacing(); }
function resetMarginsOnly() { if (confirm('Reset margins to 20px?')) resetMargins(); }
function resetFontFamiliesOnly() { if (confirm('Reset font families to defaults?')) resetAllFontFamilies(); }

// Theme fallback


/**
 * Theme variable palettes.
 * These drive the whole page (body/content/sidebar) via CSS variables.
 * Sticky nav also has legacy [data-theme=...] CSS selectors, but variables are the source of truth.
 */
const L24_THEME_VARS = {
  "sepia": {
    "--main-bg": "#fbf0d9",
    "--main-text": "#5b4636",
    "--pali-text": "#4a3a2a",
    "--english-text": "#5b4636",
    "--chinese-text": "#8b0000",
    "--header-bg": "#efe8d3",
    "--header-text": "#5b4636",
    "--button-bg": "#d8c8a9",
    "--button-text": "#5b4636",
    "--button-border": "#b8a889",
    "--sidebar-bg": "#efe8d3",
    "--sidebar-text": "#5b4636",
    "--link-color": "#2a5db0",
    "--link-hover": "#1f4a8a",
    "--link-visited": "#6b3fa0",
    "--hover-bg": "rgba(91,70,54,0.08)",
    "--alt-row-bg": "rgba(91,70,54,0.05)",
    "--markup-text": "#7b2d2d"
  },
  "light": {
    "--main-bg": "#ffffff",
    "--main-text": "#222222",
    "--pali-text": "#1f1f1f",
    "--english-text": "#222222",
    "--chinese-text": "#7a0000",
    "--header-bg": "#f3f3f3",
    "--header-text": "#222222",
    "--button-bg": "#e9e9e9",
    "--button-text": "#222222",
    "--button-border": "#cfcfcf",
    "--sidebar-bg": "#f7f7f7",
    "--sidebar-text": "#222222",
    "--link-color": "#0b57d0",
    "--link-hover": "#0842a0",
    "--link-visited": "#5b2ca3",
    "--hover-bg": "rgba(0,0,0,0.06)",
    "--alt-row-bg": "rgba(0,0,0,0.03)",
    "--markup-text": "#8a1f1f"
  },
  "cream": {
    "--main-bg": "#fff7e6",
    "--main-text": "#2a2520",
    "--pali-text": "#1f1c18",
    "--english-text": "#2a2520",
    "--chinese-text": "#7a0000",
    "--header-bg": "#f3e7cf",
    "--header-text": "#2a2520",
    "--button-bg": "#ead9b7",
    "--button-text": "#2a2520",
    "--button-border": "#cdbb95",
    "--sidebar-bg": "#f7ecd5",
    "--sidebar-text": "#2a2520",
    "--link-color": "#1e5aa8",
    "--link-hover": "#17457f",
    "--link-visited": "#6b3fa0",
    "--hover-bg": "rgba(42,37,32,0.07)",
    "--alt-row-bg": "rgba(42,37,32,0.04)",
    "--markup-text": "#7b2d2d"
  },
  "tokyo-storm": {
    "--main-bg": "#0f1419",
    "--main-text": "#dce3ea",
    "--pali-text": "#e6edf5",
    "--english-text": "#dce3ea",
    "--chinese-text": "#ff8c8c",
    "--header-bg": "#101820",
    "--header-text": "#dce3ea",
    "--button-bg": "#16202a",
    "--button-text": "#dce3ea",
    "--button-border": "#2a3a4a",
    "--sidebar-bg": "#121a22",
    "--sidebar-text": "#dce3ea",
    "--link-color": "#7aa2f7",
    "--link-hover": "#9bb8ff",
    "--link-visited": "#bb9af7",
    "--hover-bg": "rgba(220,227,234,0.08)",
    "--alt-row-bg": "rgba(220,227,234,0.04)",
    "--markup-text": "#ffb3b3"
  },
  "catppuccin-mocha": {
    "--main-bg": "#1e1e2e",
    "--main-text": "#cdd6f4",
    "--pali-text": "#cdd6f4",
    "--english-text": "#cdd6f4",
    "--chinese-text": "#f38ba8",
    "--header-bg": "#181825",
    "--header-text": "#cdd6f4",
    "--button-bg": "#313244",
    "--button-text": "#cdd6f4",
    "--button-border": "#45475a",
    "--sidebar-bg": "#181825",
    "--sidebar-text": "#cdd6f4",
    "--link-color": "#89b4fa",
    "--link-hover": "#b4befe",
    "--link-visited": "#cba6f7",
    "--hover-bg": "rgba(205,214,244,0.08)",
    "--alt-row-bg": "rgba(205,214,244,0.04)",
    "--markup-text": "#f9c74f"
  },
  "material-dark": {
    "--main-bg": "#121212",
    "--main-text": "#e6e6e6",
    "--pali-text": "#f0f0f0",
    "--english-text": "#e6e6e6",
    "--chinese-text": "#ff9e9e",
    "--header-bg": "#1d1d1d",
    "--header-text": "#e6e6e6",
    "--button-bg": "#2a2a2a",
    "--button-text": "#e6e6e6",
    "--button-border": "#3a3a3a",
    "--sidebar-bg": "#161616",
    "--sidebar-text": "#e6e6e6",
    "--link-color": "#82aaff",
    "--link-hover": "#a3c3ff",
    "--link-visited": "#c792ea",
    "--hover-bg": "rgba(230,230,230,0.08)",
    "--alt-row-bg": "rgba(230,230,230,0.04)",
    "--markup-text": "#ffcc80"
  },
  "dracula": {
    "--main-bg": "#282a36",
    "--main-text": "#f8f8f2",
    "--pali-text": "#f8f8f2",
    "--english-text": "#f8f8f2",
    "--chinese-text": "#ff79c6",
    "--header-bg": "#21222c",
    "--header-text": "#f8f8f2",
    "--button-bg": "#44475a",
    "--button-text": "#f8f8f2",
    "--button-border": "#6272a4",
    "--sidebar-bg": "#21222c",
    "--sidebar-text": "#f8f8f2",
    "--link-color": "#8be9fd",
    "--link-hover": "#a4ffff",
    "--link-visited": "#bd93f9",
    "--hover-bg": "rgba(248,248,242,0.08)",
    "--alt-row-bg": "rgba(248,248,242,0.04)",
    "--markup-text": "#ffb86c"
  },
  "github-dark": {
    "--main-bg": "#0d1117",
    "--main-text": "#c9d1d9",
    "--pali-text": "#c9d1d9",
    "--english-text": "#c9d1d9",
    "--chinese-text": "#ffa7a7",
    "--header-bg": "#161b22",
    "--header-text": "#c9d1d9",
    "--button-bg": "#21262d",
    "--button-text": "#c9d1d9",
    "--button-border": "#30363d",
    "--sidebar-bg": "#161b22",
    "--sidebar-text": "#c9d1d9",
    "--link-color": "#58a6ff",
    "--link-hover": "#79c0ff",
    "--link-visited": "#d2a8ff",
    "--hover-bg": "rgba(201,209,217,0.08)",
    "--alt-row-bg": "rgba(201,209,217,0.04)",
    "--markup-text": "#ffcc80"
  }
};

function applyThemeVars(themeName) {
  const t = L24_THEME_VARS[themeName] || L24_THEME_VARS["sepia"];
  Object.entries(t).forEach(([k, v]) => {
    document.documentElement.style.setProperty(k, v);
  });
}


window.setTheme = function(themeName) {
    const name = (themeName || 'sepia').trim();
    applyThemeVars(name);
    document.documentElement.setAttribute('data-theme', name);
    try { localStorage.setItem('theme', name); } catch(e) {}
    console.log('Theme set to:', name);
};

// =============================================================================
// INITIALIZATION AND EVENT HANDLERS
// =============================================================================

function loadSavedPreferences() {
    try {
        // Load font size
        const savedFontSize = localStorage.getItem('fontSize');
        if (savedFontSize) {
            currentFontSize = parseInt(savedFontSize);
            const mainEl = document.getElementById('main');
            if (mainEl) mainEl.style.fontSize = currentFontSize + 'px';
            const fontDisplay = document.getElementById('font-size-display');
            if (fontDisplay) fontDisplay.textContent = currentFontSize + 'px';
        }
        
        // Load line spacing
        const savedLineSpacing = localStorage.getItem('lineSpacing');
        if (savedLineSpacing) {
            currentLineSpacing = parseFloat(savedLineSpacing);
            const mainEl = document.getElementById('main');
            if (mainEl) mainEl.style.lineHeight = currentLineSpacing;
            const spacingDisplay = document.getElementById('line-spacing-display');
            if (spacingDisplay) spacingDisplay.textContent = currentLineSpacing.toFixed(1);
        }
        
        // Load margins
        const savedMargins = localStorage.getItem('margins');
        if (savedMargins) {
            currentMargins = parseInt(savedMargins);
            const mainEl = document.getElementById('main');
            if (mainEl) {
                mainEl.style.paddingLeft = currentMargins + 'px';
                mainEl.style.paddingRight = currentMargins + 'px';
            }
            const marginDisplay = document.getElementById('margin-display');
            if (marginDisplay) marginDisplay.textContent = currentMargins + 'px';
        }
        
        // Load font families
        const savedPaliFont = localStorage.getItem('paliFont');
        if (savedPaliFont) {
            const paliSelect = document.getElementById('pali-font-select');
            if (paliSelect) paliSelect.value = savedPaliFont;
            updatePaliFont(savedPaliFont);
        }
        
        const savedEnglishFont = localStorage.getItem('englishFont');
        if (savedEnglishFont) {
            const englishSelect = document.getElementById('english-font-select');
            if (englishSelect) englishSelect.value = savedEnglishFont;
            updateEnglishFont(savedEnglishFont);
        }
        
        const savedChineseFont = localStorage.getItem('chineseFont');
        if (savedChineseFont) {
            const chineseSelect = document.getElementById('chinese-font-select');
            if (chineseSelect) chineseSelect.value = savedChineseFont;
            updateChineseFont(savedChineseFont);
        }
        
        const savedChineseScript = localStorage.getItem('chineseScript');
        if (savedChineseScript) {
            const scriptRadios = document.querySelectorAll('input[name="chinese-script"]');
            scriptRadios.forEach(radio => {
                if (radio.value === savedChineseScript) {
                    radio.checked = true;
                }
            });
        }
        
        // Load theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme && window.setTheme) {
            window.setTheme(savedTheme);
        }
    } catch (e) {
        console.warn('Could not load some preferences:', e);
    }
}

function initializeNavigation() {
    console.log('🔧 Initializing FIXED navigation system...');
    
    // Initialize submenu links using event delegation
    document.addEventListener('click', function(e) {
        const target = e.target;
        
        // Handle submenu links
        if (target.id === 'themes-menu-link') {
            e.preventDefault();
            showSubmenu('themesSubmenu');
        } else if (target.id === 'font-size-menu-link') {
            e.preventDefault();
            showSubmenu('fontSizeSubmenu');
        } else if (target.id === 'font-family-menu-link') {
            e.preventDefault();
            showSubmenu('fontFamilySubmenu');
        } else if (target.id === 'line-spacing-menu-link') {
            e.preventDefault();
            showSubmenu('lineSpacingSubmenu');
        } else if (target.id === 'margins-menu-link') {
            e.preventDefault();
            showSubmenu('marginsSubmenu');
        } else if (target.id === 'reset-preferences-link') {
            e.preventDefault();
            showSubmenu('resetPreferencesSubmenu');
        }
        
        // Handle theme selection
        if (target.classList.contains('theme-item')) {
            const themeName = target.getAttribute('data-theme');
            if (themeName && window.setTheme) {
                window.setTheme(themeName);
                closeAllMenus();
                console.log('Theme changed to:', themeName);
            }
        }
        
        // Close menus when clicking outside
        if (!target.matches('.menu-button, .settings-btn, .openbtn') &&
            !target.closest('.menu-content') &&
            !target.closest('#settingsMenu') &&
            !target.closest('#langMenu') &&
            !target.closest('[id$="Submenu"]')) {
            closeAllMenus();
        }
    });
    
    // Load saved preferences
    loadSavedPreferences();
    
    // Initialize all vaggas as closed
    setTimeout(function() {
        collapseAll();
    }, 100);
    
    console.log('✅ FIXED navigation system initialized');
}

// Initialize immediately if DOM is ready, otherwise wait
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeNavigation);
} else {
    initializeNavigation();
}

// Backup initialization on window load
window.addEventListener('load', function() {
    setTimeout(initializeNavigation, 100);
});

console.log('✅ FIXED working navigation system loaded!');
console.log('🧪 Test: Click hamburger (☰), language (🌐), or settings (⚙️)');
console.log('🧪 Test: Click any Vagga header to expand/collapse individual sections');



// Smooth in-page anchor scrolling without changing sidebar state.
// - Keeps sidebar open/closed exactly as the user left it.
// - Scrolls targets to the top-left of the content column (inline:start).
// - Applies sticky-header offset (if present) and a brief highlight to reduce disorientation.


// Handle in-page anchor navigation with proper offset calculation
(function () {
    function getStickyOffsetPx() {
        const sticky = document.querySelector("div.sticky");
        if (!sticky) return 0;
        const r = sticky.getBoundingClientRect();
        if (r.top <= 1 && r.height > 0) return Math.ceil(r.height);
        return 0;
    }

    function findTargetElement(hash) {
        const id = decodeURIComponent(String(hash || "").replace(/^#/, ""));
        if (!id) return null;
        return document.getElementById(id);
    }

    function scrollToTarget(hash) {
        const el = findTargetElement(hash);
        if (!el) return false;

        // Get the element's position relative to the document
        const elementTop = el.getBoundingClientRect().top + window.pageYOffset;
        const stickyOffset = getStickyOffsetPx();

        // Calculate final scroll position accounting for sticky header
        const scrollPosition = elementTop - stickyOffset - 8;

        // Smooth scroll to position
        window.scrollTo({
            top: scrollPosition,
            behavior: "smooth"
        });

        // Brief highlight
        try {
            el.classList.add("l24-target-flash");
            window.setTimeout(function () {
                el.classList.remove("l24-target-flash");
            }, 900);
        } catch (err) { }

        return true;
    }

    // Intercept clicks on in-page hash links
    document.addEventListener("click", function (e) {
        const a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a) return;

        const href = a.getAttribute("href") || "";
        if (href === "#" || href.length < 2) return;

        const target = findTargetElement(href);
        if (!target) return;

        e.preventDefault();

        // Update URL
        try {
            history.pushState(null, "", href);
        } catch (err) { }

        // Scroll to target
        window.requestAnimationFrame(function () {
            scrollToTarget(href);
        });
    }, true);

    // Handle direct hash loads and back/forward navigation
    window.addEventListener("hashchange", function () {
        const h = window.location.hash || "";
        if (!h || h === "#") return;
        window.requestAnimationFrame(function () {
            scrollToTarget(h);
        });
    });

    // Handle initial page load with hash
    if (window.location.hash) {
        window.addEventListener("load", function () {
            window.setTimeout(function () {
                scrollToTarget(window.location.hash);
            }, 100);
        });
    }
})();