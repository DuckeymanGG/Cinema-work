import { getCurrentUser, SignOut } from "../services/authService.js";

const user = await getCurrentUser();

export const Header = () => {
  const header = document.createElement("div");
  header.id = "header";
  header.className = "stick-top";
  document.body.prepend(header);

  header.innerHTML = `
    <link rel="stylesheet" href="/css/header.css" />
     <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"
    />

    <!-- Font Awesome CSS -->
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
      integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
      crossorigin="anonymous"
      referrerpolicy="no-referrer"
    />

    <nav class="nav-main">
       <div class="container">
       <a href="/" class="logo">STREAMFLIX</a>
        <ul class="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="#movies">Movies</a></li>
           ${
             user
               ? `<a href="/pages/setting.html" class="nav-link"><img class="rounded-circle border" width="40" height="40" src="${user.photoURL ?? "https://res.cloudinary.com/duw8obwvl/image/upload/v1769083438/avatar-trang-4_m7euox.jpg"}" alt="avatar"/></a>
                          <button id="logout-btn" class="btn btn-danger">logout</button>`
               : `<li><a href="/pages/login.html"><i class="fa-regular fa-circle-user"></i></a></li>`
           }
        </ul>
        </div>
      </nav>`;

  if (user) {
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        await SignOut();
      });
    }
  }
};
