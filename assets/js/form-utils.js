/**
 * Shared form utilities for captcha-protected form submission.
 */

/**
 * Creates an ajaxSubmit handler for a captcha-protected form.
 *
 * @param {string}  formSelector    - jQuery selector for the form (e.g. "#contact-form").
 * @param {object}  resultsEl       - jQuery element for .form-results within the form.
 * @param {object}  captchaWidget   - Reference to the grecaptcha widget ID (can be null).
 * @param {number}  slideDownSpeed  - Speed for slideDown animation (default 1600).
 * @returns {Function} A function suitable as an ajaxSubmit success handler.
 */
function createFormSubmitHandler(formSelector, resultsEl, captchaWidget, slideDownSpeed) {
  slideDownSpeed = slideDownSpeed || 1600;
  return function (data) {
    var type = data.result === "error" ? "alert-danger" : "alert-success";
    resultsEl
      .removeClass("alert-danger alert-success")
      .addClass("alert " + type)
      .html("Thank you!")
      .slideDown(slideDownSpeed);

    if (data.result !== "error") {
      if (captchaWidget != null) {
        grecaptcha.reset(captchaWidget);
      }
      $(formSelector)
        .clearForm()
        .find(".input-field")
        .removeClass("input-focused");
    }
  };
}

/**
 * Sets up jQuery validate + ajaxSubmit on a form element.
 *
 * @param {string}   formSelector  - jQuery selector for the form.
 * @param {Function} onSubmitFn    - Function to call on valid submit.
 * @param {number}   slideUpSpeed  - Speed for slideUp animation (default 800).
 */
function setupFormValidation(formSelector, onSubmitFn, slideUpSpeed) {
  slideUpSpeed = slideUpSpeed || 800;
  var $form = $(formSelector);
  if ($form.length === 0) return;

  var selectRec = $form.find("select.required");
  var qf_results = $form.find(".form-results");

  $form.validate({
    invalidHandler: function () {
      qf_results.slideUp(slideUpSpeed);
    },
    submitHandler: function () {
      qf_results.slideUp(slideUpSpeed);
      onSubmitFn();
    },
  });

  selectRec.on("change", function () {
    $(this).valid();
  });

  return qf_results;
}
