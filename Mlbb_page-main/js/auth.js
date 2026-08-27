// ============================================================
// SIGN UP
// ============================================================

import {
    createUserWithEmailAndPassword,
    updateProfile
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
  
  function getSignupErrorMessage(error) {
  
    const code = error.code;
  
    const messages = {
  
      lo: {
  
        "auth/email-already-in-use":
          "ອີເມວນີ້ຖືກໃຊ້ແລ້ວ",
  
        "auth/invalid-email":
          "ອີເມວບໍ່ຖືກຕ້ອງ",
  
        "auth/weak-password":
          "ລະຫັດຜ່ານອ່ອນເກີນໄປ",
  
        "auth/missing-password":
          "ກະລຸນາໃສ່ລະຫັດຜ່ານ",
  
        "auth/network-request-failed":
          "ມີບັນຫາການເຊື່ອມຕໍ່",
  
        "auth/operation-not-allowed":
          "Firebase Authentication ຍັງບໍ່ໄດ້ເປີດໃຊ້ງານ"
      },
  
      en: {
  
        "auth/email-already-in-use":
          "This email is already registered.",
  
        "auth/invalid-email":
          "Invalid email address.",
  
        "auth/weak-password":
          "Password is too weak.",
  
        "auth/missing-password":
          "Please enter your password.",
  
        "auth/network-request-failed":
          "Network connection failed.",
  
        "auth/operation-not-allowed":
          "Firebase Authentication is not enabled."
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
  // SIGNUP FORM
  // ============================================================
  
  const signupForm = document.getElementById("formSignup");
  
  if (signupForm) {
  
    signupForm.addEventListener("submit", async (e) => {
  
      e.preventDefault();
  
  
      // --------------------------------------------------------
      // GET INPUT
      // --------------------------------------------------------
  
      const inputs =
        signupForm.querySelectorAll("input");
  
      const username =
        inputs[0].value.trim();
  
      const email =
        inputs[1].value.trim();
  
      const password =
        inputs[2].value;
  
      const confirmPassword =
        inputs[3].value;
  
  
      // --------------------------------------------------------
      // CHECK PASSWORD
      // --------------------------------------------------------
  
      if (password !== confirmPassword) {
  
        alert(
          currentLang === "lo"
            ? "ລະຫັດຜ່ານບໍ່ກົງກັນ"
            : "Passwords do not match."
        );
  
        return;
      }
  
  
      // --------------------------------------------------------
      // CHECK PASSWORD LENGTH
      // --------------------------------------------------------
  
      if (password.length < 6) {
  
        alert(
          currentLang === "lo"
            ? "ລະຫັດຜ່ານຕ້ອງມີຢ່າງໜ້ອຍ 6 ຕົວ"
            : "Password must be at least 6 characters."
        );
  
        return;
      }
  
  
      // --------------------------------------------------------
      // CHECK USERNAME
      // --------------------------------------------------------
  
      if (!username) {
  
        alert(
          currentLang === "lo"
            ? "ກະລຸນາໃສ່ຊື່ຜູ້ໃຊ້"
            : "Please enter a username."
        );
  
        return;
      }
  
  
      // --------------------------------------------------------
      // BUTTON
      // --------------------------------------------------------
  
      const button =
        signupForm.querySelector(".auth-submit");
  
      button.disabled = true;
  
      button.textContent =
        currentLang === "lo"
          ? "ກຳລັງສ້າງບັນຊີ..."
          : "Creating account...";
  
  
      // --------------------------------------------------------
      // CREATE ACCOUNT
      // --------------------------------------------------------
  
      try {
  
        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );
  
  
        const user =
          userCredential.user;
  
  
        // ------------------------------------------------------
        // SAVE USERNAME TO FIREBASE AUTH PROFILE
        // ------------------------------------------------------
  
        await updateProfile(user, {
          displayName: username
        });
  
  
        // ------------------------------------------------------
        // SAVE USER DATA LOCALLY
        // ------------------------------------------------------
  
        localStorage.setItem(
          "ashveilUser",
          JSON.stringify({
  
            uid: user.uid,
  
            username: username,
  
            email: user.email
  
          })
        );
  
  
        // ------------------------------------------------------
        // SUCCESS
        // ------------------------------------------------------
  
        alert(
          currentLang === "lo"
            ? "ສ້າງບັນຊີສຳເລັດ!"
            : "Account created successfully!"
        );
  
  
        // ------------------------------------------------------
        // REDIRECT
        // ------------------------------------------------------
  
        window.location.href =
          "index.html";
  
  
      } catch (error) {
  
        console.error(
          "SIGNUP ERROR:",
          error
        );
  
        alert(
          getSignupErrorMessage(error)
        );
  
  
        button.disabled = false;
  
        button.textContent =
          currentLang === "lo"
            ? "ສະໝັກສະມາຊິກ"
            : "Create Account";
      }
  
    });
  
  }