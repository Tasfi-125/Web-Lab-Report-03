document.getElementById("biodataForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");

    // Age validation
    if (age < 18 || age > 60) {
        message.style.color = "red";
        message.innerHTML = "Age must be between 18 and 60.";
        return;
    }

    // Phone validation (only numbers, 11 digits example)
    let phonePattern = /^[0-9]{11}$/;
    if (!phonePattern.test(phone)) {
        message.style.color = "red";
        message.innerHTML = "Phone number must be 11 digits.";
        return;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.innerHTML = "Enter a valid email address.";
        return;
    }

    message.style.color = "green";
    message.innerHTML = "Biodata submitted successfully!";
});
