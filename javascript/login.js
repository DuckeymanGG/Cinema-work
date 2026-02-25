import {
  signIn,
  getCurrentUser,
  SignInWithGG,
} from "../services/authService.js";

getCurrentUser();

const form = document.getElementById("login-form");
const btnLoginGG = document.getElementById("login-with-google");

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
    window.location.href = "/pages/watch.html"; // trang sau login
  } catch (error) {
    console.error(error);
  }
});

btnLoginGG.addEventListener("click", async () => {
  try {
    await SignInWithGG();
  } catch (err) {
    console.error("Lỗi trong quá trình đăng nhập với tài khoản google:", err);
  }
});
