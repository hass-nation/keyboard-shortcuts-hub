// Filters any table rows carrying a [data-search] attribute against the
// value typed into the nearest preceding input#q. Works for the combined
// homepage table and for single-app pages alike.
(function () {
  const input = document.getElementById("q");
  if (!input) return;

  const rows = Array.from(document.querySelectorAll("tr[data-search]"));
  const empty = document.getElementById("no-results");

  input.addEventListener("input", () => {
    const term = input.value.trim().toLowerCase();
    let visible = 0;
    rows.forEach((row) => {
      const match = !term || row.getAttribute("data-search").includes(term);
      row.style.display = match ? "" : "none";
      if (match) visible++;
    });
    if (empty) empty.style.display = visible ? "none" : "block";
  });
})();
