//Import app đã được học
import { auth, db } from "../javascript/firebaseConfig.js";
import {
  collection,
  getDocs,
  getDoc,
  setDoc,
  doc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword, //Đăng kí tài khoản
  signInWithEmailAndPassword, //Đăng nhập
  signOut, //Đăng xuất
  onAuthStateChanged, //Hàm kích hoạt => có sự thay đổi User
  //Kích hoạt cái hàm khi mà User đăng nhập, đăng kí, đăng xuất
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const provider = new GoogleAuthProvider();

//Viết hàm đăng kí tài khoản => Gọi API, truy ván DB
export async function signUp(email, password) {
  try {
    console.log("Someone wanna signup");
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const uid = userCredential.user.uid;

    // Create Firestore user document
    await setDoc(doc(db, "users", uid), {
      email,
      role: "user",
      createdAt: serverTimestamp(),
    });

    return userCredential;
  } catch (err) {
    console.error("Lỗi trong quá trình đăng ký: ", err);
    throw err; //
  }
}

export async function signIn(email, password) {
  try {
    const response = await signInWithEmailAndPassword(auth, email, password);
    const uid = response.user.uid;

    // Check if user document exists
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    // Only create if it doesn't exist (edge case - shouldn't normally happen)
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        email,
        role: "user",
        createdAt: serverTimestamp(),
      });
    }

    return response;
  } catch (err) {
    console.error("Lỗi trong quá trình đăng nhập:", err);
    throw err;
  }
}

function AuthStateChanged(callback) {
  const path = window.location.href;

  return onAuthStateChanged(auth, (user) => {
    if (user && path.includes("login.html")) {
      window.location.href = "../index.html";
      return;
    }

    if (!user && path.includes("./pages/setting.html")) {
      window.location.href = "/";
      return;
    }

    if (callback) callback(user);
  });
}

export async function getCurrentUser() {
  try {
    return new Promise((resolve) => {
      const unsubcribe = AuthStateChanged((user) => {
        unsubcribe();
        resolve(user);
      });
    });
  } catch (err) {
    console.error("Lỗi trong quá trình getCurrentUser: ", err);
  }
}

export async function SignOut() {
  try {
    await signOut(auth);
    window.location.href = "/";
  } catch (err) {
    console.error("Lỗi trong quá trình đăng xuất: ", err);
  }
}

export async function SignInWithGG() {
  try {
    const response = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(response);
    const token = credential.accessToken;
    const user = response.user;

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        role: "user",
        createdAt: serverTimestamp(),
      });
    }

    window.location.href = "/";

    return {
      data: { token, user },
    };
  } catch (err) {
    console.error("Lỗi trong quá trình đăng nhập:", err);
  }
}
