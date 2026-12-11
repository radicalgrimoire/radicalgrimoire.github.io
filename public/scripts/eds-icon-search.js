(() => {
  const gallery = document.querySelector("[data-eds-icon-gallery]");
  const search = gallery.querySelector("[data-eds-icon-search]");
  const input = gallery.querySelector("[data-eds-icon-query]");
  const count = gallery.querySelector("[data-eds-icon-count]");
  const empty = gallery.querySelector("[data-eds-icon-empty]");
  const icons = Array.from(gallery.querySelectorAll("[data-eds-icon-name]"));

  function render() {
    const query = input.value.trim().toLowerCase();
    let matches = 0;
    for (const icon of icons) {
      icon.hidden = !icon.dataset.edsIconName.toLowerCase().includes(query);
      if (!icon.hidden) matches++;
    }
    count.textContent = `${matches}件`;
    empty.hidden = matches > 0;
  }

  input.addEventListener("input", render);
  render();
  search.hidden = false;
})();
