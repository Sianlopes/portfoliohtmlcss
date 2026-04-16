document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const btnText = document.querySelector(".btn-text");
  const loader = document.querySelector(".loader");

  btnText.style.display = "none";
  loader.style.display = "block";

  const templateParams = {
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  const payload = {
    name: templateParams.from_name,
    email: templateParams.from_email,
    message: templateParams.message
  };

  fetch('http://localhost:5000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })
  .then((response) => response.json())
  .then((data) => {
    if (data.success) {
      loader.style.display = "none";
      btnText.style.display = "block";
      btnText.textContent = "Message Sent ✓";

      setTimeout(() => {
        btnText.textContent = "Send Message";
        document.getElementById("contact-form").reset();
      }, 2500);
    } else {
      throw new Error(data.message || 'Error occurred');
    }
  })
  .catch((error) => {
    alert("Failed to send message: " + error.message);
    console.log(error);

    loader.style.display = "none";
    btnText.style.display = "block";
  });
});