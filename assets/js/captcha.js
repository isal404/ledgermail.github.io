(function () {
  var response;
  var verifyCallback = function (resp) {
    qf_results.removeClass("alert-danger alert-success").html("");
    response = resp;
  };

  function onSubmit() {
    return new Promise(function (resolve) {
      if (response) {
        $("#contact-form").ajaxSubmit({
          target: qf_results,
          dataType: "json",
          success: createFormSubmitHandler(
            "#contact-form",
            qf_results,
            contactFormWidget,
            1600
          ),
        });
      } else {
        qf_results
          .removeClass("alert-danger alert-success")
          .addClass("alert alert-danger")
          .html("complete captcha")
          .slideDown(800);
      }
      resolve();
    });
  }

  var onSubmitPop = function (response) {
    return new Promise(function (resolve) {
      if (response) {
        $("#p-contact-form").ajaxSubmit({
          target: qf_results_p,
          dataType: "json",
          success: createFormSubmitHandler(
            "#p-contact-form",
            qf_results_p,
            null,
            400
          ),
        });
      }
      resolve();
    });
  };

  onLoad = function () {
    contactPopWidget = grecaptcha.render("contact-pop-captcha", {
      sitekey: "6Le9FxkbAAAAAFZoz7TzhkrXK0uuRaL2hUlVhMEa",
      callback: onSubmitPop,
    });
    contactFormWidget = grecaptcha.render("contact-form-captcha", {
      sitekey: "6Le9FxkbAAAAAFZoz7TzhkrXK0uuRaL2hUlVhMEa",
      callback: verifyCallback,
    });
  };

  if (!$().validate || !$().ajaxSubmit) {
    return true;
  }

  var qf_results = setupFormValidation("#contact-form", onSubmit, 800);
  var qf_results_p = setupFormValidation("#p-contact-form", function () {
    contactPopWidget;
  }, 400);
})(jQuery);
