//Import app đã được học
import { auth, adminAccountConfig } from "../firebaseConfig.js";

import {
  createUserWithEmailAndPassword, //Đăng kí tài khoản
  signInWithEmailAndPassword, //Đăng nhập
  signOut, //Đăng xuất
  onAuthStateChanged, //Hàm kích hoạt => có sự thay đổi User
  //Kích hoạt cái hàm khi mà User đăng nhập, đăng kí, đăng xuất
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

//Viết hàm đăng kí tài khoản => Gọi API, truy ván DB
export async function signUp(email, password) {
  console.log("Someone wanna signup");
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function signIn(email, password) {
  console.log("Someone wanna login");
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signOutUser() {
  console.log("Someone wanna signout");
  return signOut(auth);
}

export function onAuthChanged(cb) {
  console.log("Someone wanna change auth state");
  return onAuthStateChanged(auth, cb);
}
