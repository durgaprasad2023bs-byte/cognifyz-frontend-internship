document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var password = document.getElementById("password").value;
    
    if (name == "" || email == "" || phone == "" || password == "") {
        alert("Please fill all fields");
    }
    else if (!email.includes("@")) {
        alert("Enter valid email");
    }
    else if (phone.length != 10) {
        alert("Enter 10 digit phone number");
    }
    else if (password.length < 6) {
        alert("Password must be 6 characters");
    }
    else {
        alert("Form submitted successfully!");
    }
});
