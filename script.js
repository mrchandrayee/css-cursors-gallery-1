const cursorNames = [
  "auto","default","none","context-menu","help","pointer","progress","wait",
  "cell","crosshair","text","vertical-text","alias","copy","move","no-drop",
  "not-allowed","grab","grabbing","all-scroll","col-resize","row-resize",
  "n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize",
  "se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize",
  "zoom-in","zoom-out"
];
const grid = document.getElementById("grid");
const search = document.getElementById("search");
const preview = document.getElementById("preview");
const previewName = document.getElementById("previewName");
const totalCount = document.getElementById("totalCount");
function render(filter="") {
  const matches = cursorNames.filter(name => name.includes(filter.toLowerCase().trim()));
  totalCount.textContent = matches.length;
  grid.innerHTML = "";
  if (!matches.length) {
    grid.innerHTML = '<div class="empty">No cursor styles found. Try another search.</div>';
    return;
  }
  matches.forEach(name => {
    const card = document.createElement("article");
    card.className = "cursor-card";
    card.tabIndex = 0;
    card.style.cursor = name;
    card.innerHTML = `<span class="name">${name}</span><code>cursor: ${name};</code><button class="copy" type="button" aria-label="Copy ${name} CSS">COPY</button>`;
    const show = () => { preview.style.cursor = name; previewName.textContent = name; };
    card.addEventListener("mouseenter", show);
    card.addEventListener("focus", show);
    card.querySelector(".copy").addEventListener("click", async event => {
      event.stopPropagation();
      const button = event.currentTarget;
      try {
        await navigator.clipboard.writeText(`cursor: ${name};`);
        button.textContent = "DONE";
      } catch {
        button.textContent = "SELECT";
      }
      setTimeout(() => button.textContent = "COPY", 1100);
    });
    grid.appendChild(card);
  });
}
search.addEventListener("input", () => render(search.value));
document.getElementById("applyCustom").addEventListener("click", () => {
  const url = document.getElementById("customUrl").value.trim();
  const message = document.getElementById("customMessage");
  if (!url) { message.textContent = "Please paste a valid image URL."; return; }
  try {
    const parsed = new URL(url);
    if (!["http:","https:"].includes(parsed.protocol)) throw new Error();
    preview.style.cursor = `url("${parsed.href}"), auto`;
    previewName.textContent = "custom URL";
    message.textContent = "Custom cursor applied to the preview panel.";
  } catch { message.textContent = "Invalid URL. Use an http or https image URL."; }
});
document.getElementById("resetCustom").addEventListener("click", () => {
  preview.style.cursor = "default";
  previewName.textContent = "default";
  document.getElementById("customUrl").value = "";
  document.getElementById("customMessage").textContent = "Preview reset.";
});
render();
