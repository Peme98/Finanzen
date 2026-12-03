
// Prüfen, ob ein Benutzer angemeldet ist
async function pruefeLogin() {

    const { data, error } = await window.supabaseClient.auth.getSession();

    if (error || !data.session) {
        window.location.replace("./login.html");
        return;
    }

    // Aktuellen Benutzer global verfügbar machen
    window.aktuellerBenutzer = data.session.user;

}

pruefeLogin();


// Logout-Funktion
async function logoutUser() {

    const { error } = await window.supabaseClient.auth.signOut();

    if (error) {
        alert("Abmeldung fehlgeschlagen: " + error.message);
        return;
    }

    window.location.href = "./login.html";
}
