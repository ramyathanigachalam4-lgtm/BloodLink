import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyADGKRjSu4H_cB3YjXJXlwvP7Eo1oQ9D-Y",
  authDomain: "bloodlink-c9f84.firebaseapp.com",
  projectId: "bloodlink-c9f84",
  storageBucket: "bloodlink-c9f84.firebasestorage.app",
  messagingSenderId: "126654774883",
  appId: "1:126654774883:web:5aef8bbcebef1469694256"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const registerBtn = document.getElementById("registerOrgan");

registerBtn.addEventListener("click", async () => {

  const name = document.getElementById("organName").value;
  const age = document.getElementById("organAge").value;
  const phone = document.getElementById("organPhone").value;
  const location = document.getElementById("organLocation").value;
  const organ = document.getElementById("organType").value;

  try {

    await addDoc(collection(db, "organDonors"), {
      name,
      age,
      phone,
      location,
      organ
    });

    alert("❤️ Organ Donor Registered Successfully");

  } catch (error) {

    alert("Error: " + error.message);

  }

});