const form = document.querySelector(".get-early-access__form");
const warningMessage = document.querySelector(".warning-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.getElementById("GET-email");
  const isValid = emailInput.checkValidity();
  /*
  if (!isValid) {
    warningMessage.classList.remove("hidden");
  } else {
    warningMessage.classList.add("hidden");
  }
    */

  warningMessage.classList.toggle("hidden", isValid);
});
