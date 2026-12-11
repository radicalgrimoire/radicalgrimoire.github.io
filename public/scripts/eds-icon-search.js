(() => {
  const gallery = document.querySelector("[data-eds-icon-gallery]");
  const search = gallery.querySelector("[data-eds-icon-search]");
  const input = gallery.querySelector("[data-eds-icon-query]");
  const count = gallery.querySelector("[data-eds-icon-count]");
  const empty = gallery.querySelector("[data-eds-icon-empty]");
  const tooltip = gallery.querySelector("[data-eds-icon-tooltip]");
  const icons = Array.from(gallery.querySelectorAll("[data-eds-icon-name]"));
  let activeIcon = null;
  let dismissedIcon = null;

  function hideTooltip() {
    tooltip.hidden = true;
    activeIcon = null;
  }

  function showTooltip(icon) {
    tooltip.textContent = icon.dataset.edsIconName;
    tooltip.hidden = false;
    const target = icon.getBoundingClientRect();
    const bounds = tooltip.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - bounds.width - 8, target.left + (target.width - bounds.width) / 2));
    const above = target.top - bounds.height;
    const top = above >= 8 ? above : Math.min(target.bottom, window.innerHeight - bounds.height - 8);
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(8, top)}px`;
    activeIcon = icon;
  }

  function render() {
    hideTooltip();
    const query = input.value.trim().toLowerCase();
    let matches = 0;
    for (const icon of icons) {
      icon.hidden = !icon.dataset.edsIconName.toLowerCase().includes(query);
      if (!icon.hidden) matches++;
    }
    count.textContent = `${matches}件`;
    empty.hidden = matches > 0;
  }

  gallery.addEventListener("pointerover", (event) => {
    if (event.pointerType === "touch") return;
    const icon = event.target.closest("[data-eds-icon-name]");
    if (icon && icon !== activeIcon && icon !== dismissedIcon) showTooltip(icon);
  });
  gallery.addEventListener("pointerout", (event) => {
    const icon = event.target.closest("[data-eds-icon-name]");
    if (icon && (icon.contains(event.relatedTarget) || tooltip.contains(event.relatedTarget))) return;
    if (event.target === tooltip && activeIcon && activeIcon.contains(event.relatedTarget)) return;
    if (icon || event.target === tooltip) {
      hideTooltip();
      dismissedIcon = null;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeIcon) {
      dismissedIcon = activeIcon;
      hideTooltip();
    }
  });
  window.addEventListener("scroll", hideTooltip, { passive: true });
  window.addEventListener("resize", hideTooltip);
  input.addEventListener("input", render);
  render();
  for (const icon of icons) icon.querySelector("summary").removeAttribute("title");
  search.hidden = false;
})();
