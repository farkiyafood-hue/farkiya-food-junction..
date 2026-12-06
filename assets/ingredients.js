window.FARKIYA_INGREDIENTS = {
  "veg-thali": "Common ingredients: Rice, roti, dal, seasonal vegetables, spices and oil.",
  "non-veg-thali": "Common ingredients: Rice, roti, dal, chicken or other non-vegetarian curry, spices and oil."
};

if (Array.isArray(window.FARKIYA_MENU)) {
  window.FARKIYA_MENU.forEach(function(item) {
    if (window.FARKIYA_INGREDIENTS[item.slug]) {
      item.details = window.FARKIYA_INGREDIENTS[item.slug];
    }
  });
}
