// Clean Navigation System

function toggleNav() {
    const sb = document.getElementById("mySidebar");
    const main = document.getElementById("main");
    const sticky = document.querySelector("div.sticky");
    
    if (sb && main) {
        const newWidth = sb.style.width === "300px" ? "0px" : "300px";
        sb.style.width = newWidth;
        main.style.marginLeft = newWidth;
        
        if (sticky) {
            sticky.style.marginLeft = newWidth;
        }
    }
}

function closeNav() { 
    const sb = document.getElementById("mySidebar");
    const main = document.getElementById("main");
    const sticky = document.querySelector("div.sticky");
    
    if (sb && main) {
        sb.style.width = "0"; 
        main.style.marginLeft = "0"; 
        
        if (sticky) {
            sticky.style.marginLeft = "0";
        }
    }
}

function load_sutta(sutta) { 
    window.location.hash = sutta; 
}

function closeAllMenus(except) {
    document.querySelectorAll(".menu-content").forEach(m => { 
        if(m.id !== except) m.classList.remove('show'); 
    });
}

function toggleLangMenu() { 
    closeAllMenus('langMenu'); 
    document.getElementById("langMenu").classList.toggle("show"); 
}

// Language toggling functions
function showAllLangs() { 
    document.body.classList.remove('hide-pali', 'hide-english', 'hide-chinese'); 
    closeAllMenus(null); 
}

function showPaliEng() { 
    document.body.classList.add('hide-chinese'); 
    document.body.classList.remove('hide-pali', 'hide-english'); 
    closeAllMenus(null); 
}

function showPaliChi() { 
    document.body.classList.add('hide-english'); 
    document.body.classList.remove('hide-pali', 'hide-chinese'); 
    closeAllMenus(null); 
}

function showEngChi() { 
    document.body.classList.add('hide-pali'); 
    document.body.classList.remove('hide-english', 'hide-chinese'); 
    closeAllMenus(null); 
}

function showPali() { 
    document.body.classList.add('hide-english', 'hide-chinese'); 
    document.body.classList.remove('hide-pali'); 
    closeAllMenus(null); 
}

function showEnglish() { 
    document.body.classList.add('hide-pali', 'hide-chinese'); 
    document.body.classList.remove('hide-english'); 
    closeAllMenus(null); 
}

function showChinese() { 
    document.body.classList.add('hide-pali', 'hide-english'); 
    document.body.classList.remove('hide-chinese'); 
    closeAllMenus(null); 
}

// Backward compatibility
function showBothLangs() { showPaliEng(); }

// Sidebar functions
function collapseAll() { 
    document.querySelectorAll('.collapsible-content, .samyutta-content, .sutta-list').forEach(c => c.style.display = "none"); 
}

function expandAll() { 
    document.querySelectorAll('.collapsible-content, .samyutta-content, .sutta-list').forEach(c => c.style.display = "block"); 
}

// Close menus when clicking outside
window.onclick = function(event) { 
    if (!event.target.matches('.menu-button, .settings-btn')) {
        closeAllMenus(null); 
    }
}

// Initialize navigation
function initializeNavigation() {
    const sidebar = document.getElementById('mySidebar');
    if (sidebar) {
        sidebar.addEventListener('click', function(e) {
            if (e.target.matches('.collapsible-header, .samyutta-header, .sutta-group-header')) {
                const content = e.target.nextElementSibling;
                if (content) {
                     content.style.display = content.style.display === "block" ? "none" : "block";
                }
            }
        });
    }
}