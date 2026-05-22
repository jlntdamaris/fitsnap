function login() {

    // Mengambil nilai input
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    // Validasi jika kosong
    if (email === "" || password === "") {
        alert("Isi Email dan Password");
        return;
    }

    // Mengambil data akun dari localStorage
    let akun = JSON.parse(localStorage.getItem("akun")) || [];

    // Mencari user berdasarkan email dan password
    let user = akun.find(function(u) {
        return u.email === email && u.password === password;
    });

    // Jika akun tidak ditemukan
    if (!user) {
        alert("Email atau Password Salah");
        return;
    }

    // Menyimpan data user yang login
    localStorage.setItem("userLogin", JSON.stringify(user));

    // Notifikasi berhasil
    alert("Login Berhasil");

    // Pindah ke dashboard
    window.location.href = "user.html";
}