import { signUp } from "../services/authService.js";
import {
  getAuth,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const form = document.getElementById("register-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Lấy dữ liệu từ form
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Validate cơ bản
  if (!username || !email || !password || !confirmPassword) {
    alert("Vui lòng điền đầy đủ thông tin");
    return;
  }

  if (password !== confirmPassword) {
    alert("Mật khẩu xác nhận không khớp");
    return;
  }

  if (password.length < 6) {
    alert("Mật khẩu phải có ít nhất 6 ký tự");
    return;
  }

  try {
    // Tạo tài khoản Firebase
    const userCredential = await signUp(email, password);
    const user = userCredential.user;

    // Cập nhật displayName
    await updateProfile(user, {
      displayName: username,
    });

    alert("Đăng ký thành công!");
    window.location.href = "./login.html";
  } catch (error) {
    console.error(error);

    // Xử lý lỗi Firebase phổ biến
    switch (error.code) {
      case "auth/email-already-in-use":
        alert("Email đã được sử dụng");
        break;
      case "auth/invalid-email":
        alert("Email không hợp lệ");
        break;
      case "auth/weak-password":
        alert("Mật khẩu quá yếu");
        break;
      default:
        alert("Đăng ký thất bại");
    }
  }
});
