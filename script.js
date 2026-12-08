// Feature: Filter menu items by category.
document.addEventListener("DOMContentLoaded", function () {
  var filterButtons = document.querySelectorAll(".filter-button");
  var menuCards = document.querySelectorAll(".menu-card");

  function showMenu(category) {
    menuCards.forEach(function (card) {
      if (category === "all" || card.getAttribute("data-category") === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");
      showMenu(button.getAttribute("data-category"));
    });
  });
});
