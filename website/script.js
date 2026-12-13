(function () {
  var form = document.getElementById("signup");
  var input = document.getElementById("email");
  var msg = document.getElementById("msg");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = input.value.trim();
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    msg.className = "msg " + (valid ? "ok" : "bad");
    msg.textContent = valid
      ? "Thanks! We’ll send membership details to " + email + "."
      : "Enter a valid email address, like name@example.com.";
    if (valid) form.reset();
  });
})();
