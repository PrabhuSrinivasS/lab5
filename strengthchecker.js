$(document).ready(function () {

  $("#password").on("input", function () {

    let password = $(this).val();

    let meter = $(".strength-meter");

    let text = $(".strength-text");

    let strength = 0;

    // Length check
    if (password.length >= 8) {
      strength++;
    }

    // Uppercase
    if (password.match(/[A-Z]/)) {
      strength++;
    }

    // Lowercase
    if (password.match(/[a-z]/)) {
      strength++;
    }

    // Number
    if (password.match(/\d/)) {
      strength++;
    }

    // Special character
    if (password.match(/[!@#$%^&*(),.?":{}|<>]/)) {
      strength++;
    }

    meter.removeClass();

    meter.addClass("strength-meter");

    switch (strength) {

      case 1:
        meter.addClass("very-weak");
        meter.css("width", "20%");
        text.text("Very Weak");
        break;

      case 2:
        meter.addClass("weak");
        meter.css("width", "40%");
        text.text("Weak");
        break;

      case 3:
        meter.addClass("medium");
        meter.css("width", "60%");
        text.text("Medium");
        break;

      case 4:
        meter.addClass("strong");
        meter.css("width", "80%");
        text.text("Strong");
        break;

      case 5:
        meter.addClass("very-strong");
        meter.css("width", "100%");
        text.text("Very Strong");
        break;

      default:
        meter.css("width", "0%");
        text.text("");
    }

  });

});