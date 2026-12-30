// Wait until the page is ready before attaching jQuery events.
$(document).ready(function () {
  // Open and close the mobile navigation menu.
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
    const isOpen = $(".nav-links").hasClass("open");
    $(this).attr("aria-expanded", isOpen);
  });

  // Apply the saved theme. Light mode is used if no choice is saved.
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    $("body").addClass("dark-mode");
    $(".theme-toggle").text("☀️ Light");
  }

  // Switch between light and dark themes.
  $(".theme-toggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const darkModeOn = $("body").hasClass("dark-mode");
    localStorage.setItem("portfolio-theme", darkModeOn ? "dark" : "light");
    $(this).text(darkModeOn ? "☀️ Light" : "🌙 Dark");
  });

  // Fade in page sections when they are displayed.
  $(".fade-in").each(function (index) {
    const element = $(this);
    setTimeout(function () {
      element.addClass("visible");
    }, 100 + index * 120);
  });

  // Print only the resume page content using the browser print dialog.
  $("#printResume").on("click", function () {
    window.print();
  });

  // Validate the contact form. This does not send a message to a server.
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#fullName").val().trim();
    const email = $("#email").val().trim();
    const subject = $("#subject").val().trim();
    const message = $("#message").val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    $(".error-message").text("");
    $("#formResult").text("").removeClass("success failure");

    if (name.length < 2) {
      $("#nameError").text("Please enter a name with at least 2 characters.");
      valid = false;
    }
    if (!emailPattern.test(email)) {
      $("#emailError").text("Please enter a valid email address.");
      valid = false;
    }
    if (subject.length < 3) {
      $("#subjectError").text("Please enter a subject with at least 3 characters.");
      valid = false;
    }
    if (message.length < 10) {
      $("#messageError").text("Please enter a message with at least 10 characters.");
      valid = false;
    }

    if (valid) {
      $("#formResult").text("Validation successful! No message has been sent.").addClass("success");
      this.reset();
    } else {
      $("#formResult").text("Please correct the highlighted fields.").addClass("failure");
    }
  });
});
