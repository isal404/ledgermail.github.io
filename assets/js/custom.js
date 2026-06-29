/**
 * Fade-swap the image source on an element.
 *
 * @param {string} selector - jQuery selector for the <img> element.
 * @param {string} src      - New image source path.
 */
function swapImage(selector, src) {
  $(selector).fadeOut(300, function () {
    $(selector).attr("src", src);
    $(selector).fadeIn(300);
  });
}

function showCustomization() {
  swapImage("#cus-com-img", "images/customization.png");
}

function showCommercialization() {
  swapImage("#cus-com-img", "images/commercialization.png");
}
