(function () {
  "use strict";
  var input = document.getElementById("software-search");
  var grid = document.getElementById("software-grid");
  var count = document.getElementById("software-count");
  var empty = document.getElementById("software-empty");
  if (!input || !grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
  function apply() {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var hay = (card.getAttribute("data-search") || "") + " " + card.textContent.toLowerCase();
      var match = !q || hay.indexOf(q) !== -1;
      card.style.display = match ? "" : "none";
      if (match) shown++;
    });
    count.textContent = shown + " of " + cards.length + " softwares";
    empty.hidden = shown !== 0;
  }
  input.addEventListener("input", apply);
  apply();
})();
