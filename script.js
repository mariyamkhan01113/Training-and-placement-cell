document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // MOBILE MENU
  // =========================
  const toggleBtn = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");

  if (toggleBtn && navbar) {
    toggleBtn.addEventListener("click", () => {
      navbar.classList.toggle("active");
    });
  }

  // =========================
  // LOGIN & REGISTER TABS
  // =========================
  const loginTab = document.getElementById("login-tab");
  const registerTab = document.getElementById("register-tab");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  if (loginTab && registerTab && loginForm && registerForm) {

    loginTab.addEventListener("click", () => {
      loginTab.classList.add("active");
      registerTab.classList.remove("active");
      loginForm.style.display = "flex";
      registerForm.style.display = "none";
    });

    registerTab.addEventListener("click", () => {
      registerTab.classList.add("active");
      loginTab.classList.remove("active");
      registerForm.style.display = "flex";
      loginForm.style.display = "none";
    });

    // =========================
    // REGISTER
    // =========================
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("reg-name").value;
      const email = document.getElementById("reg-email").value;
      const password = document.getElementById("reg-password").value;
      const branch = document.getElementById("reg-branch").value;

      try {
        const res = await fetch("http://localhost:5000/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, branch })
        });

        const data = await res.json();

        if (data.success) {
          alert("Registration successful!");
          registerForm.reset();
          loginTab.click();
        } else {
          alert(data.message || "Registration failed");
        }

      } catch (err) {
        console.error(err);
        alert("Backend not reachable");
      }
    });

    // =========================
    // LOGIN
    // =========================
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.getElementById("login-email").value;
      const password = document.getElementById("login-password").value;

      try {
        const res = await fetch("http://localhost:5000/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.success) {
          alert("Login successful");
          window.location.href = "recruitement.html";
        } else {
          alert(data.message || "Login failed");
        }

      } catch (err) {
        console.error(err);
        alert("Backend not reachable");
      }
    });

  }
});
