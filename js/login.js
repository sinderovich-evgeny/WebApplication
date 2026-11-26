"use strict";

const form = document.getElementById("login-form");
const message = document.getElementById("message");

// Testbenutzer ausschließlich für Demonstrationszwecke.
// Eine echte Authentifizierung muss serverseitig erfolgen.
const testUser = {
    username: "demo",
    password: "Demo123"
};

// Event-Handler für das Login-Formular.
form.addEventListener("submit", function (event) {

    // Verhindert das automatische Neuladen der Seite.
    event.preventDefault();

    const username = document
        .getElementById("username").value.trim();

    const password = document
        .getElementById("password").value;

    if (validateLogin(username, password)) {
        showMessage("Anmeldung erfolgreich.", true);
    } else {
        showMessage(
            "Benutzername oder Passwort ist falsch.",
            false
        );
    }
});

// Überprüft die eingegebenen Zugangsdaten.
function validateLogin(username, password) {
    return username === testUser.username
        && password === testUser.password;
}

// Zeigt eine Erfolgs- oder Fehlermeldung an.
function showMessage(text, success) {
    message.textContent = text;
    message.className = success ? "success" : "error";
}