// PasswordGuard - Cek Kekuatan Password

function cekPassword(password) {
    if (password.length < 8) {
        return "Password terlalu pendek";
    }

    let adaAngka = /\d/.test(password);
    let adaHuruf = /[a-zA-Z]/.test(password);

    if (adaAngka && adaHuruf) {
        return "Password kuat";
    } else {
        return "Password lemah";
    }
}

let password = "Abc12345";
console.log("Hasil:", cekPassword(password));

