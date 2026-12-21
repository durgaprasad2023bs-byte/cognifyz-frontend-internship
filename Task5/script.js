function getUsers() {
  var msg = document.getElementById("msg");
  var userList = document.getElementById("userList");
  msg.innerHTML = "Loading...";

  // get users from api
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(function (response) {
      return response.json();
    })
    .then(function (users) {
      msg.innerHTML = "";
      userList.innerHTML = "";

      // make one card for each user
      for (var i = 0; i < users.length; i++) {
        userList.innerHTML +=
          "<div class='card'>" +
          "<h3>" + users[i].name + "</h3>" +
          "<p>Email: " + users[i].email + "</p>" +
          "<p>City: " + users[i].address.city + "</p>" +
          "<p>Company: " + users[i].company.name + "</p>" +
          "</div>";
      }
    })
    .catch(function () {
      msg.innerHTML = "Something went wrong";
    });
} 
