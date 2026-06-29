(function () {
  var response;
  var verifyCallback = function (resp) {
    qf_results.removeClass("alert-danger alert-success").html("");
    response = resp;
  };

  function onSubmit() {
    return new Promise(function (resolve) {
      if (response) {
        $("#pricing-form").ajaxSubmit({
          target: qf_results,
          dataType: "json",
          success: createFormSubmitHandler(
            "#pricing-form",
            qf_results,
            pricingFormWidget,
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

  onLoad = function () {
    pricingFormWidget = grecaptcha.render("pricing-form-captcha", {
      sitekey: "6Le9FxkbAAAAAFZoz7TzhkrXK0uuRaL2hUlVhMEa",
      callback: verifyCallback,
    });
  };

  if (!$().validate || !$().ajaxSubmit) {
    console.log("pricingForm: jQuery Form or Form Validate not Defined.");
    return true;
  }

  var qf_results = setupFormValidation("#pricing-form", onSubmit, 800);
})(jQuery);
