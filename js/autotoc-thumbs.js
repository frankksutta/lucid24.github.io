/*
  AutoTOC collapsed heading thumbnails (L24).
  Shows a 24x24 thumbnail in <summary> when the first content element
  immediately after a <details.l24-acc> is (or contains) an <img>.
*/
(function(){
  function firstImgAfter(details){
    if(!details) return null;
    let n = details.nextElementSibling;
    if(!n) return null;
    if(n.tagName === "IMG") return n;
    if(n.tagName === "DIV"){
      const c = n.firstElementChild;
      if(c && c.tagName === "IMG") return c;
      const inner = n.querySelector && n.querySelector("img");
      if(inner) return inner;
    }
    return null;
  }
  function ensureThumb(summary, img){
    if(!summary || !img) return;
    if(summary.querySelector(".autotoc-thumb")) return;
    const t = img.cloneNode(false);
    t.classList.add("autotoc-thumb");
    t.removeAttribute("width"); t.removeAttribute("height");
    // put after twisty + heading text so it doesn't mess the toggle icon
    summary.insertBefore(t, summary.firstChild.nextSibling || summary.firstChild);
  }
  function init(){
    document.querySelectorAll("details.l24-acc").forEach(d=>{
      const summary = d.querySelector(":scope > summary");
      if(!summary) return;
      const img = firstImgAfter(d);
      if(!img) return;
      ensureThumb(summary, img);
    });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
