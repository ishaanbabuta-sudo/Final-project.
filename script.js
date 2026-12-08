function showCategory(type) {
  var categories = document.getElementsByClassName("category");

  for (var i = 0; i < categories.length; i++) {
    if (type === "all" || categories[i].id === type) {
      categories[i].style.display = "block";
    } else {
      categories[i].style.display = "none";
    }
  }
}


function checkForm() {
  var name = document.getElementById("name").value;
  var message = document.getElementById("message").value;
  var error = document.getElementById("error-message");

  if (name.trim() === "" || message.trim() === "") {
    error.textContent = "Please enter your name and a message.";
    return false;
  }

  error.textContent = "";
  return true;
}
