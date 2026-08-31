// ============================================================
// LOGIN
// ============================================================

import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail
  } from "firebase/auth";
  
  import { auth } from "./firebase.js";
  
  
  // ============================================================
  // LANGUAGE
  // ============================================================
  
  let currentLang =
    localStorage.getItem("ashveilLanguage") === "en"
      ? "en"
      : "lo";
  
  
  // ============================================================
  // ERROR MESSAGE
  // ============================================================
  
  function getLoginErrorMessage(error) {
  
    const code = error.code;
  
    const messages = {
  
      lo: {
  
        "auth/user-not-found":
          "ບໍ່ພົບບັນຊີນີ້",
  
        "auth/wrong-password":
          "ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ",
  
        "auth/invalid-credential":
          "ອີເມວ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ",
  
        "auth/invalid-email":
          "ອີເມວບໍ່ຖືກຕ້ອງ",
  
        "auth/too-many-requests":
          "ລອງຫຼາຍເກີນໄປ ກະລຸນາລອງໃໝ່ພາຍຫຼັງ",
  
        "auth/network-request-failed":
          "ມີບັນຫາການເຊື່ອມຕໍ່"
      },
  
      en: {
  
        "auth/user-not-found":
          "Account not found.",
  
        "auth/wrong-password":
          "Incorrect password.",
  
        "auth/invalid-credential":
          "Invalid email or password.",
  
        "auth/invalid-email":
          "Invalid email address.",
  
        "auth/too-many-requests":
          "Too many attempts. Please try again later.",
  
        "auth/network-request-failed":
          "Network connection failed."
      }
  
    };
  
    return (
      messages[currentLang]?.[code] ||
      (
        currentLang === "lo"
          ? "ເກີດຂໍ້ຜິດພາດ"
          : "Something went wrong."
      )
    );
  }
  
  
  // ============================================================
  // LOGIN FORM
  // ============================================================
  
  const loginForm =
    document.getElementById("formLogin");
  
  if (loginForm) {
  
    loginForm.addEventListener(
      "submit",
      async (e) => {
  
        e.preventDefault();
  
  
        // ------------------------------------------------------
        // GET INPUT
        // ------------------------------------------------------
  
        const account =
          loginForm
            .querySelector("input[type='text']")
            .value
            .trim();
  
        const password =
          loginForm
            .querySelector("input[type='password']")
            .value;
  
  
        // ------------------------------------------------------
        // BUTTON
        // ------------------------------------------------------
  
        const button =
          loginForm.querySelector(".auth-submit");
  
        button.disabled = true;
  
        button.textContent =
          currentLang === "lo"
            ? "ກຳລັງເຂົ້າ..."
            : "Signing in...";
  
  
        // ------------------------------------------------------
        // LOGIN
        // ------------------------------------------------------
  
        try {
  
          const userCredential =
            await signInWithEmailAndPassword(
              auth,
              account,
              password
            );
  
  
          const user =
            userCredential.user;
  
  
          // ----------------------------------------------------
          // SAVE USER
          // ----------------------------------------------------
  
          localStorage.setItem(
            "ashveilUser",
            JSON.stringify({
  
              uid: user.uid,
  
              username:
                user.displayName || "",
  
              email:
                user.email
  
            })
          );

          const welcomeName =
            user.displayName ||
            (user.email ? user.email.split("@")[0] : "Player");

          const welcomeHistory = JSON.parse(localStorage.getItem("mlbbWelcomeHistory") || "[]");
          const welcomeEntry = {
            text: currentLang === "lo" ? `ຍິນດີຕ້ອນຮັບ, ${welcomeName}!` : `Welcome back, ${welcomeName}!`,
            time: currentLang === "lo" ? "ເມື່ອກີດ" : "Just now"
          };

          if (!welcomeHistory.some(item => item.text === welcomeEntry.text)) {
            welcomeHistory.unshift(welcomeEntry);
            localStorage.setItem("mlbbWelcomeHistory", JSON.stringify(welcomeHistory.slice(0, 10)));
          }
  
  
          // ----------------------------------------------------
          // SUCCESS
          // ----------------------------------------------------
  
          alert(
            currentLang === "lo"
              ? "ເຂົ້າລະບົບສຳເລັດ!"
              : "Signed in successfully!"
          );
  
  
          window.location.href =
            "index.html";
  
  
        } catch (error) {
  
          console.error(
            "LOGIN ERROR:",
            error
          );
  
          alert(
            getLoginErrorMessage(error)
          );
  
  
          button.disabled = false;
  
          button.textContent =
            currentLang === "lo"
              ? "ເຂົ້າສູ່ລະບົບ"
              : "Sign In";
        }
  
      }
    );
  
  }
  
  
  // ============================================================
  // FORGOT PASSWORD
  // ============================================================
  
  const forgotButton =
    document.querySelector(".forgot");
  
  if (forgotButton) {
  
    forgotButton.addEventListener(
      "click",
      async (e) => {
  
        e.preventDefault();
  
  
        const email =
          loginForm
            ?.querySelector("input[type='text']")
            ?.value
            .trim();
  
  
        if (!email) {
  
          alert(
            currentLang === "lo"
              ? "ກະລຸນາໃສ່ອີເມວກ່ອນ"
              : "Please enter your email first."
          );
  
          return;
        }
  
  
        try {
  
          await sendPasswordResetEmail(
            auth,
            email
          );
  
  
          alert(
            currentLang === "lo"
              ? "ສົ່ງລິ້ງຕັ້ງລະຫັດໃໝ່ແລ້ວ"
              : "Password reset email sent."
          );
  
  
        } catch (error) {
  
          console.error(
            "RESET PASSWORD ERROR:",
            error
          );
  
          alert(
            getLoginErrorMessage(error)
          );
  
        }
  
      }
    );
  
  }