const amount = document.getElementById("amount");
const amountValue = document.getElementById("amountValue");
const modal = document.getElementById("modal");

amount.addEventListener("input", () => {
  amountValue.textContent = amount.value;
});

function openForm() {
  modal.style.display = "block";
}

function closeForm() {
  modal.style.display = "none";
}

function submitForm() {
  alert("Application received (Demo only)");
  closeForm();
}