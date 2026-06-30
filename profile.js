import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
getFirestore,
doc,
getDoc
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

const params = new URLSearchParams(window.location.search);
const donorId = params.get("id");


async function loadProfile() {

const docRef = doc(db, "donors", donorId);
const docSnap = await getDoc(docRef);

if (docSnap.exists()) {

const donor = docSnap.data();

document.getElementById("name").textContent = donor.name;
document.getElementById("blood").textContent = donor.blood;
document.getElementById("location").textContent = donor.location;
document.getElementById("phone").textContent = donor.phone;
document.getElementById("availability").textContent = donor.availability;
document.getElementById("trust").textContent = donor.trustScore || 100;

}
}

loadProfile();
