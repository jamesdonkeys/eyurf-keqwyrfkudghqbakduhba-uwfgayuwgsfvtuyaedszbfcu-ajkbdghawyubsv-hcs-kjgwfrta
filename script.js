const PASSWORD = "1"; // BURAYI DEĞİŞTİR

function login() {
    const value = document.getElementById("password").value;

    if (value === PASSWORD) {
        document.getElementById("login").style.display = "none";
        document.getElementById("content").style.display = "block";
    } else {
        alert("❌ Şifre yanlış");
    }
}
