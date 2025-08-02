// Run welcome popup on page load
welcomeMessage();

// Validate form input and show result
function validateForm() {
  // Ambil semua elemen input
  const name = document.getElementById("name-input").value.trim();
  const email = document.getElementById("email-input").value.trim();
  const phone = document.getElementById("phone-input").value.trim();
  const message = document.getElementById("message-input").value.trim();
  const result = document.getElementById("result-form");

  // Validasi semua field harus diisi
  if (!name || !email || !phone || !message) {
    result.textContent = "❌ All fields must be filled in before sending a message!";
    result.classList.remove("text-green-600");
    result.classList.add("text-red-600");
  } else {
    result.textContent = ` Thank you ${name},Alamat Email: ${email},No.Hp: ${phone},Message: ${message}. Your message has been sent! ✅`;
    result.classList.remove("text-red-600");
    result.classList.add("text-green-600");

    // Reset form jika diinginkan
    document.getElementById("name-input").value = "";
    document.getElementById("email-input").value = "";
    document.getElementById("phone-input").value = "";
    document.getElementById("message-input").value = "";
  }
}


// Prompt user name for welcome message
function welcomeMessage() {
  const popup = prompt("Please enter your name:");
  if (popup) {
    const welcomeElement = document.getElementById("welcome-speech");
    welcomeElement.textContent = popup;
  }
}
