document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var msg = document.getElementById("message");

    if (name == "" || email == "" || password == "") {
        msg.innerHTML = "Please fill all fields";
    } 
    else if (!email.includes("@")) {
        msg.innerHTML = "Enter valid email";
    } 
    else if (password.length < 6) {
        msg.innerHTML = "Password must be 6 characters";
    } 
    else {
        msg.innerHTML = "Form submitted successfully!";
    }
});
