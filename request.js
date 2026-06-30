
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

const requestBtn = document.getElementById("createRequest");

requestBtn.addEventListener("click", async () => {

const patient = document.getElementById("patient").value;
const blood = document.getElementById("bloodRequest").value;
const hospital = document.getElementById("hospital").value;
const location = document.getElementById("requestLocation").value;
const urgency = document.getElementById("urgency").value;
const phone = document.getElementById("requestPhone").value;

try {

  await addDoc(collection(db, "requests"), {
    patient,
    blood,
    hospital,
    location,
    urgency,
    phone
  });

  alert("🚨 Blood Request Created Successfully");
  alert("Please delete your request from Emergency feed after receiving blood so that others know your requirement has been fulfilled. 🩸Thankyou💖")

} catch (error) {

  alert(error.code);
  alert(error.message);

}
});   