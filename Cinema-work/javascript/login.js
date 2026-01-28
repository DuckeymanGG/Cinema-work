import { signIn } from "../services/authService.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { auth } from "./firebaseConfig.js";

const form = document.getElementById("login-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.querySelector(".inp-email").value.trim();
  const password = document.querySelector(".inp-pwd").value;

  if (!email || !password) {
    alert("Vui lòng nhập email và mật khẩu");
    return;
  }

  try {
    await signIn(email, password);
    alert("Đăng nhập thành công");
    window.location.href = "./index.html"; // trang sau login
  } catch (error) {
    console.error(error);

    switch (error.code) {
      case "auth/user-not-found":
        alert("Tài khoản không tồn tại");
        break;
      case "auth/wrong-password":
        alert("Sai mật khẩu");
        break;
      case "auth/invalid-email":
        alert("Email không hợp lệ");
        break;
      case "auth/too-many-requests":
        alert("Thử lại sau ít phút");
        break;
      default:
        alert("Đăng nhập thất bại");
    }
  }
});
onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "./index.html";
  }
});
