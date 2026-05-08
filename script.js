const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event){

  event.preventDefault();

  let username = document.getElementById("username").value;

  let password = document.getElementById("password").value;

  // Check if fields are empty
  if(username === "" || password === ""){

    document.getElementById("error").innerText =
    "Please fill all fields";

  }

  else{

    // Save username
    localStorage.setItem("name", username);

    // Go to welcome page
    window.location.href = "welcome.html";

  }

});