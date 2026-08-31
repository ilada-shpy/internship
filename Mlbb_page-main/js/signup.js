/* ============================================================
   FIREBASE AUTH
   signup.js
   ============================================================ */


/* ============================================================
   FIREBASE IMPORT
   ============================================================ */

   import {
    initializeApp
  } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
  
  
  import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail,
    signOut,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence,
    onAuthStateChanged
  } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
  
  
  /* ============================================================
     FIREBASE CONFIG
     ============================================================ */
  
  const firebaseConfig = {
  
    apiKey:
      "AIzaSyBGhJnGC1XLZkslKhwjAyk4kGU_uus5p4U",
  
    authDomain:
      "web-dev-59e11.firebaseapp.com",
  
    projectId:
      "web-dev-59e11",
  
    storageBucket:
      "web-dev-59e11.firebasestorage.app",
  
    messagingSenderId:
      "151776671872",
  
    appId:
      "1:151776671872:web:6a67d9c623873cfe0cce65",
  
    measurementId:
      "G-BL7DXLB0XZ"
  
  };
  
  
  /* ============================================================
     INITIALIZE FIREBASE
     ============================================================ */
  
  const app =
    initializeApp(firebaseConfig);
  
  
  const auth =
    getAuth(app);
  
  
  /* ============================================================
     FIREBASE AUTH STATE
     ============================================================ */
  
  onAuthStateChanged(auth, (user) => {
  
    if (user) {
  
      console.log(
        "✅ Firebase Authenticated"
      );
  
      console.log(
        "UID:",
        user.uid
      );
  
      console.log(
        "Email:",
        user.email
      );
  
      console.log(
        "Display Name:",
        user.displayName
      );
  
    } else {
  
      console.log(
        "❌ Firebase not authenticated"
      );
  
    }
  
  });
  
  
  console.log(
    "🔥 Firebase initialized"
  );
  
  
  console.log(
    "Project:",
    firebaseConfig.projectId
  );
  
  
  /* ============================================================
     ELEMENTS
     ============================================================ */
  
  const formSignup =
    document.getElementById(
      "formSignup"
    );
  
  
  const formLogin =
    document.getElementById(
      "formLogin"
    );
  
  
  const signupButton =
    document.getElementById(
      "signupButton"
    );
  
  
  const loginButton =
    document.getElementById(
      "loginButton"
    );
  
  
  const forgotPassword =
    document.getElementById(
      "forgotPassword"
    );
  
  
  const authMessage =
    document.getElementById(
      "authMessage"
    );
  
  
  /* ============================================================
     MESSAGE
     ============================================================ */
  
  function showMessage(
    message,
    type = "error"
  ) {
  
    if (!authMessage) {
  
      alert(message);
  
      return;
  
    }
  
  
    authMessage.textContent =
      message;
  
  
    authMessage.className =
      `auth-message show ${type}`;
  
  }
  
  
  function clearMessage() {
  
    if (!authMessage) return;
  
  
    authMessage.textContent =
      "";
  
  
    authMessage.className =
      "auth-message";
  
  }
  
  
  /* ============================================================
     FIREBASE ERROR MESSAGE
     ============================================================ */
  
  function firebaseErrorMessage(
    error
  ) {
  
    console.error(
      "Firebase Error:",
      error
    );
  
  
    switch (error.code) {
  
  
      /* ========================================================
         SIGN UP
         ======================================================== */
  
      case "auth/email-already-in-use":
  
        return "ອີເມວນີ້ມີບັນຊີແລ້ວ";
  
  
      case "auth/invalid-email":
  
        return "ຮູບແບບອີເມວບໍ່ຖືກຕ້ອງ";
  
  
      case "auth/weak-password":
  
        return "ລະຫັດຜ່ານອ່ອນເກີນໄປ ຕ້ອງມີຢ່າງໜ້ອຍ 6 ຕົວ";
  
  
      case "auth/operation-not-allowed":
  
        return "Email/Password Authentication ຍັງບໍ່ໄດ້ເປີດ";
  
  
      /* ========================================================
         LOGIN
         ======================================================== */
  
      case "auth/user-not-found":
  
        return "ບໍ່ພົບບັນຊີນີ້";
  
  
      case "auth/wrong-password":
  
        return "ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ";
  
  
      case "auth/invalid-credential":
  
        return "ອີເມວ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ";
  
  
      case "auth/user-disabled":
  
        return "ບັນຊີນີ້ຖືກປິດໃຊ້ງານ";
  
  
      /* ========================================================
         OTHER
         ======================================================== */
  
      case "auth/too-many-requests":
  
        return "ພະຍາຍາມຫຼາຍເກີນໄປ ກະລຸນາລອງໃໝ່ພາຍຫຼັງ";
  
  
      case "auth/network-request-failed":
  
        return "ບໍ່ສາມາດເຊື່ອມຕໍ່ Firebase ໄດ້";
  
  
      case "auth/requires-recent-login":
  
        return "ກະລຸນາເຂົ້າລະບົບໃໝ່";
  
  
      default:
  
        return (
          "ເກີດຂໍ້ຜິດພາດ: " +
          (error.message || "Unknown error")
        );
  
    }
  
  }
  
  
  /* ============================================================
     SIGN UP
     ============================================================ */
  
  if (formSignup) {
  
    formSignup.addEventListener(
      "submit",
      async function (event) {
  
        event.preventDefault();
  
  
        clearMessage();
  
  
        /* ======================================================
           GET INPUT
           ====================================================== */
  
        const usernameInput =
          document.getElementById(
            "signupUsername"
          );
  
  
        const emailInput =
          document.getElementById(
            "signupEmail"
          );
  
  
        const passwordInput =
          document.getElementById(
            "signupPassword"
          );
  
  
        const confirmPasswordInput =
          document.getElementById(
            "signupConfirmPassword"
          );
  
  
        const agreeTermsInput =
          document.getElementById(
            "agreeTerms"
          );
  
  
        const username =
          usernameInput
            ?.value
            .trim() || "";
  
  
        const email =
          emailInput
            ?.value
            .trim() || "";
  
  
        const password =
          passwordInput
            ?.value || "";
  
  
        const confirmPassword =
          confirmPasswordInput
            ?.value || "";
  
  
        const agreeTerms =
          agreeTermsInput
            ?.checked || false;
  
  
        console.log(
          "Signup username:",
          username
        );
  
  
        console.log(
          "Signup email:",
          email
        );
  
  
        /* ======================================================
           VALIDATION
           ====================================================== */
  
        if (username.length < 3) {
  
          showMessage(
            "ຊື່ຜູ້ໃຊ້ຕ້ອງມີຢ່າງໜ້ອຍ 3 ຕົວ"
          );
  
          return;
  
        }
  
  
        if (!email) {
  
          showMessage(
            "ກະລຸນາໃສ່ອີເມວ"
          );
  
          return;
  
        }
  
  
        if (password.length < 6) {
  
          showMessage(
            "ລະຫັດຜ່ານຕ້ອງມີຢ່າງໜ້ອຍ 6 ຕົວ"
          );
  
          return;
  
        }
  
  
        if (
          password !==
          confirmPassword
        ) {
  
          showMessage(
            "ລະຫັດຜ່ານບໍ່ກົງກັນ"
          );
  
          return;
  
        }
  
  
        if (!agreeTerms) {
  
          showMessage(
            "ກະລຸນາຍອມຮັບເງື່ອນໄຂການໃຊ້ງານ"
          );
  
          return;
  
        }
  
  
        /* ======================================================
           DISABLE BUTTON
           ====================================================== */
  
        if (signupButton) {
  
          signupButton.disabled =
            true;
  
          signupButton.textContent =
            "Creating...";
  
        }
  
  
        try {
  
          /* ====================================================
             CREATE FIREBASE ACCOUNT
             ==================================================== */
  
          const userCredential =
            await createUserWithEmailAndPassword(
              auth,
              email,
              password
            );
  
  
          const user =
            userCredential.user;
  
  
          console.log(
            "✅ Firebase user created"
          );
  
  
          console.log(
            "UID:",
            user.uid
          );
  
  
          /* ====================================================
             SAVE USERNAME TO FIREBASE
             ==================================================== */
  
          await updateProfile(
            user,
            {
              displayName:
                username
            }
          );
  
  
          console.log(
            "✅ Display name saved:",
            username
          );
  
  
          /* ====================================================
             IMPORTANT
             ====================================================
  
             createUserWithEmailAndPassword()
             automatically logs the user in.
  
             We do NOT save ashveilUser here,
             because user should login manually.
  
          ==================================================== */
  
  
          /* ====================================================
             SIGN OUT AFTER SIGN UP
             ==================================================== */
  
          await signOut(auth);
  
  
          console.log(
            "✅ Signup user signed out"
          );
  
  
          /* ====================================================
             CLEAR OLD LOGIN STORAGE
             ==================================================== */
  
          localStorage.removeItem(
            "ashveilUser"
          );
  
          localStorage.removeItem(
            "mlbb_uid"
          );
  
          localStorage.removeItem(
            "mlbb_email"
          );
  
          localStorage.removeItem(
            "mlbb_username"
          );
  
  
          /* ====================================================
             SWITCH TO LOGIN
             ==================================================== */
  
          if (
            typeof showLogin ===
            "function"
          ) {
  
            showLogin();
  
          }
  
  
          /* ====================================================
             PUT EMAIL INTO LOGIN
             ==================================================== */
  
          const loginEmailInput =
            document.getElementById(
              "loginEmail"
            );
  
  
          if (loginEmailInput) {
  
            loginEmailInput.value =
              email;
  
          }
  
  
          /* ====================================================
             CLEAR PASSWORD
             ==================================================== */
  
          const loginPasswordInput =
            document.getElementById(
              "loginPassword"
            );
  
  
          if (loginPasswordInput) {
  
            loginPasswordInput.value =
              "";
  
            loginPasswordInput.focus();
  
          }
  
  
          /* ====================================================
             SUCCESS MESSAGE
             ==================================================== */
  
          showMessage(
            "ສະໝັກສະມາຊິກສຳເລັດ! ກະລຸນາເຂົ້າສູ່ລະບົບ.",
            "success"
          );
  
  
          /* ====================================================
             RESET SIGNUP BUTTON
             ==================================================== */
  
          if (signupButton) {
  
            signupButton.disabled =
              false;
  
            signupButton.textContent =
              "ສະໝັກສະມາຊິກ";
  
          }
  
        }
  
        catch (error) {
  
          console.error(
            "❌ Signup failed:",
            error
          );
  
  
          showMessage(
            firebaseErrorMessage(
              error
            )
          );
  
  
          if (signupButton) {
  
            signupButton.disabled =
              false;
  
            signupButton.textContent =
              "ສະໝັກສະມາຊິກ";
  
          }
  
        }
  
      }
    );
  
  }
  
  
  /* ============================================================
     LOGIN
     ============================================================ */
  
  if (formLogin) {
  
    formLogin.addEventListener(
      "submit",
      async function (event) {
  
        event.preventDefault();
  
  
        clearMessage();
  
  
        /* ======================================================
           GET INPUT
           ====================================================== */
  
        const emailInput =
          document.getElementById(
            "loginEmail"
          );
  
  
        const passwordInput =
          document.getElementById(
            "loginPassword"
          );
  
  
        const rememberInput =
          document.getElementById(
            "rememberMe"
          );
  
  
        const email =
          emailInput
            ?.value
            .trim() || "";
  
  
        const password =
          passwordInput
            ?.value || "";
  
  
        const rememberMe =
          rememberInput
            ?.checked || false;
  
  
        /* ======================================================
           VALIDATION
           ====================================================== */
  
        if (!email) {
  
          showMessage(
            "ກະລຸນາໃສ່ອີເມວ"
          );
  
          return;
  
        }
  
  
        if (!password) {
  
          showMessage(
            "ກະລຸນາໃສ່ລະຫັດຜ່ານ"
          );
  
          return;
  
        }
  
  
        /* ======================================================
           DISABLE LOGIN BUTTON
           ====================================================== */
  
        if (loginButton) {
  
          loginButton.disabled =
            true;
  
          loginButton.textContent =
            "Signing in...";
  
        }
  
  
        try {
  
          /* ====================================================
             PERSISTENCE
             ==================================================== */
  
          await setPersistence(
            auth,
  
            rememberMe
              ? browserLocalPersistence
              : browserSessionPersistence
          );
  
  
          /* ====================================================
             LOGIN
             ==================================================== */
  
          const userCredential =
            await signInWithEmailAndPassword(
              auth,
              email,
              password
            );
  
  
          const user =
            userCredential.user;
  
  
          console.log(
            "✅ Login successful"
          );
  
  
          console.log(
            "UID:",
            user.uid
          );
  
  
          console.log(
            "Email:",
            user.email
          );
  
  
          console.log(
            "Display Name:",
            user.displayName
          );
  
  
          /* ====================================================
             SAVE USER
             ==================================================== */
  
          localStorage.setItem(
            "mlbb_uid",
            user.uid
          );
  
  
          localStorage.setItem(
            "mlbb_email",
            user.email || ""
          );
  
  
          localStorage.setItem(
            "mlbb_username",
            user.displayName || ""
          );
  
  
          /* ====================================================
             IMPORTANT
             Create ashveilUser
             for index.html
          ==================================================== */
  
          const ashveilUser = {
  
            uid:
              user.uid,
  
            email:
              user.email || "",
  
            username:
              user.displayName || ""
  
          };
  
  
          localStorage.setItem(
            "ashveilUser",
            JSON.stringify(
              ashveilUser
            )
          );

          const welcomeHistory = JSON.parse(localStorage.getItem("mlbbWelcomeHistory") || "[]");
          const welcomeEntry = {
            text: currentLang === "lo"
              ? `ຍິນດີຕ້ອນຮັບ, ${ashveilUser.username || "Player"}!`
              : `Welcome back, ${ashveilUser.username || "Player"}!`,
            time: currentLang === "lo" ? "ເມື່ອກີດ" : "Just now"
          };

          if (!welcomeHistory.some(item => item.text === welcomeEntry.text)) {
            welcomeHistory.unshift(welcomeEntry);
            localStorage.setItem("mlbbWelcomeHistory", JSON.stringify(welcomeHistory.slice(0, 10)));
          }
  
  
          console.log(
            "✅ ashveilUser saved:",
            ashveilUser
          );
  
  
          /* ====================================================
             VERIFY STORAGE
             ==================================================== */
  
          console.log(
            "mlbb_uid:",
            localStorage.getItem(
              "mlbb_uid"
            )
          );
  
  
          console.log(
            "ashveilUser:",
            localStorage.getItem(
              "ashveilUser"
            )
          );
  
  
          /* ====================================================
             SUCCESS
             ==================================================== */
  
          showMessage(
            "ເຂົ້າສູ່ລະບົບສຳເລັດ! ກຳລັງໄປໜ້າຫຼັກ...",
            "success"
          );
  
  
          /* ====================================================
             REDIRECT
             ==================================================== */
  
          setTimeout(
            () => {
  
              window.location.href =
                "index.html";
  
            },
            1000
          );
  
        }
  
        catch (error) {
  
          console.error(
            "❌ Login failed:",
            error
          );
  
  
          showMessage(
            firebaseErrorMessage(
              error
            )
          );
  
  
          if (loginButton) {
  
            loginButton.disabled =
              false;
  
            loginButton.textContent =
              "ເຂົ້າສູ່ລະບົບ";
  
          }
  
        }
  
      }
    );
  
  }
  
  
  /* ============================================================
     FORGOT PASSWORD
     ============================================================ */
  
  if (forgotPassword) {
  
    forgotPassword.addEventListener(
      "click",
      async function (event) {
  
        event.preventDefault();
  
  
        clearMessage();
  
  
        /* ======================================================
           GET EMAIL
           ====================================================== */
  
        const emailInput =
          document.getElementById(
            "loginEmail"
          );
  
  
        const email =
          emailInput
            ?.value
            .trim() || "";
  
  
        /* ======================================================
           VALIDATION
           ====================================================== */
  
        if (!email) {
  
          showMessage(
            "ກະລຸນາໃສ່ອີເມວກ່ອນ"
          );
  
  
          if (emailInput) {
  
            emailInput.focus();
  
          }
  
  
          return;
  
        }
  
  
        /* ======================================================
           SEND PASSWORD RESET
           ====================================================== */
  
        try {
  
          await sendPasswordResetEmail(
            auth,
            email
          );
  
  
          showMessage(
            "ສົ່ງລິ້ງສຳລັບຕັ້ງລະຫັດຜ່ານໃໝ່ໄປທີ່ອີເມວແລ້ວ",
            "success"
          );
  
        }
  
        catch (error) {
  
          console.error(
            "❌ Password reset failed:",
            error
          );
  
  
          showMessage(
            firebaseErrorMessage(
              error
            )
          );
  
        }
  
      }
    );
  
  }
  
  
  /* ============================================================
     DEBUG
     ============================================================ */
  
  console.log(
    "🔥 Auth script loaded successfully"
  );
  
  
  console.log(
    "Firebase Auth:",
    auth
  );