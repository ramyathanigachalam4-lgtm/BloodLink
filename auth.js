import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
getAuth,
createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
apiKey: "AIzaSyADGKRjSu4H_cB3YjXJXlwvP7Eo1oQ9D-Y",
authDomain: "bloodlink-c9f84.firebaseapp.com",
projectId: "bloodlink-c9f84",
storageBucket: "bloodlink-c9f84.firebasestorage.app",
messagingSenderId: "126654774883",
appId: "1:126654774883:web:5aef8bbcebef1469694256"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const signupBtn = document.getElementById("signupBtn");

if (signupBtn) {

signupBtn.addEventListener("click", async () => {


const email = document.getElementById("signupEmail").value;
const password = document.getElementById("signupPassword").value;

try {

  await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  alert("Account Created Successfully ✅");

  window.location.href = "index.html";

} catch (error) {

  alert(error.message);

}

});

}
