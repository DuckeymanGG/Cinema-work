import { getShoes, addShoe } from "./services/shoeService.js";
import {
  signIn,
  signUp,
  signOutUser,
  onAuthChanged,
  isAdmin,
} from "./authService.js";

const authForm = document.getElementById("authForm");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const btnSignIn = document.getElementById("btnSignIn");

//validate auth email and auth password
function validateAuthForm() {
  const isValid =
    authEmail.value.trim() !== "" && authPassword.value.trim() !== "";
  btnSignIn.style.display = isValid ? "inline-block" : "none";
}

authEmail.addEventListener("input", validateAuthForm);
authPassword.addEventListener("input", validateAuthForm);

authForm?.addEventListener("submit", async (ev) => {
  ev.preventDefault();

  const email = authEmail.value;
  const password = authPassword.value;
  console.log("submited email and password: ", email, password);

  const user = await signIn(email, password).then((data) => {
    console.log(" Log User: ", data);
  }); //user uuid == admin uuid ?

  if (isAdmin(user)) {
    window.location.href = "./index.html";
  } else currentUser = null;
});

//First time hide the signin button
validateAuthForm();

const email = document.getElementById("authEmail");
const password = document.getElementById("authPassword");

email.addEventListener("change", (ev) => {
  console.log("Email : ", email.value);
});

password.addEventListener("change", (ev) => {
  console.log("Email : ", password.value);
});
