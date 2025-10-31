//make a script when the login is in the db of user o colaborators
//if user redirect to user.html
//if colaborator redirect to colaborator.html
//if not found show error message

document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById("loginForm");
    const errorMessage = document.getElementById("errorMessage");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const formData = new FormData(loginForm);
        const username = formData.get("username");
        const password = formData.get("password");

        // Simulate a login request
        setTimeout(function() {
            if (username === "user" && password === "password") {
                window.location.href = "/user.html";
            } else if (username === "colaborator" && password === "password") {
                window.location.href = "/colaborator.html";
            } else {
                errorMessage.textContent = "Usuario o contraseña incorrectos";
            }
        }, 1000);
    });
});
