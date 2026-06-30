import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getFirestore,
  collection,
  getDocs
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

const feed = document.getElementById("feed");

async function loadRequests() {

  const querySnapshot = await getDocs(collection(db, "requests"));

  querySnapshot.forEach((doc) => {

    const data = doc.data();

    feed.innerHTML += `
      <div class="card">
        <h3>🚨 ${data.blood} Blood Needed</h3>
        <p><strong>Patient:</strong> ${data.patient}</p>
        <p><strong>Hospital:</strong> ${data.hospital}</p>
        <p><strong>Location:</strong> ${data.location}</p>
        <p><strong>Urgency:</strong> ${data.urgency}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>

<a href="tel:${data.phone}">
  <button>📞 Call</button>
</a>

<a href="https://wa.me/91${data.phone}" target="_blank">
  <button>💬 WhatsApp</button>
</a>
<button onclick="deleteRequest('${doc.id}')">
    🗑️ Delete Request
</button>
      </div>
    `;

  });

}

loadRequests();
import {
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

window.deleteRequest = async function(id) {

  await deleteDoc(doc(db, "requests", id));

  alert("🗑️ Request Deleted");

  location.reload();

};