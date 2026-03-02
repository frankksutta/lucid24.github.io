// page init hooks

(function(){
  function setupSideTocTree(){
    const sidebar = document.getElementById('mySidebar');
    if (!sidebar) return;

    // Only enable this behavior for the new button+link structure.
    if (!sidebar.querySelector('button.side-toc-toggle[aria-controls]')) return;

    function setExpanded(btn, expanded){
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      const id = btn.getAttribute('aria-controls');
      if (id) {
        const ul = document.getElementById(id);
        if (ul) ul.hidden = !expanded;
      }
      const li = btn.closest('li.side-toc-item');
      if (li) li.classList.toggle('is-open', expanded);
    }

    // Initialize is-open based on aria-expanded (handles open-by-default)
    sidebar.querySelectorAll('button.side-toc-toggle[aria-controls]').forEach(btn => {
      setExpanded(btn, btn.getAttribute('aria-expanded') === 'true');
    });

    // Click routing:
    // - clicking the text link navigates
    // - clicking anywhere else in the row toggles (only if the node has children)
    sidebar.addEventListener('click', (e) => {
      const link = e.target.closest('a.side-toc-link');
      if (link) return; // normal navigation

      const row = e.target.closest('.side-toc-row');
      if (!row) return;

      const btn = row.querySelector('button.side-toc-toggle[aria-controls]');
      if (!btn) return; // leaf: do nothing

      e.preventDefault();
      e.stopPropagation();

      setExpanded(btn, btn.getAttribute('aria-expanded') !== 'true');
    });

    // Override helpers used by the sidebar header buttons.
    window.sideTocExpandAll = function(){
      sidebar.querySelectorAll('button.side-toc-toggle[aria-controls]').forEach(btn => setExpanded(btn, true));
    };
    window.sideTocCollapseAll = function(){
      sidebar.querySelectorAll('button.side-toc-toggle[aria-controls]').forEach(btn => setExpanded(btn, false));
    };
  }

  setupSideTocTree();
})();
