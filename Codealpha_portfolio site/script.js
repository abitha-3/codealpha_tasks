document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("print-resume").addEventListener("click", function () {
  window.print();
});

document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = event.target.name.value;
  const email = event.target.email.value;
  const message = event.target.message.value;
  const status = document.getElementById("form-status");

  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");

  status.textContent = "Opening your email app...";
  window.location.href = "mailto:hello@abith.dev?subject=" + subject + "&body=" + body;
});
