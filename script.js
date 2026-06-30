import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
getFirestore,
collection,
getDocs,
doc,
updateDoc,
increment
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

// SEARCH DONORS

const searchBtn = document.getElementById("searchBtn");

if (searchBtn) {

searchBtn.addEventListener("click", async () => {


const bloodGroup =
  document.getElementById("searchBlood").value;

const location =
  document.getElementById("searchLocation")
  .value
  .trim()
  .toLowerCase();

const results =
  document.getElementById("results");

results.innerHTML = "";

const querySnapshot =
  await getDocs(collection(db, "donors"));
let found = false;
querySnapshot.forEach((document) => {

  const donor = document.data();
  const donorId = document.id;

  if (
    donor.blood === bloodGroup &&
    (
        location === "" ||
        donor.location.toLowerCase().includes(location)
    )
) {

    found = true;
    results.innerHTML += `
  
      <div class="card">

        <h3>${donor.name}</h3>

        <p><strong>Blood:</strong> ${donor.blood}</p>

        <p><strong>Location:</strong> ${donor.location}</p>

        <p>🚑 Availability:
          ${donor.availability || "Not Specified"}
        </p>

        <a href="tel:${donor.phone}">
          <button>📞 Call</button>
        </a>

        <a href="https://wa.me/91${donor.phone}" target="_blank">
          <button>💬 WhatsApp</button>
        </a>

        <a href="profile.html?id=${donorId}">
          <button>👤 View Profile</button>
        </a>

        <p>⭐ Trust Score:
          ${donor.trustScore || 100}
        </p>

        <p>🚫 Reports:
          ${donor.reports || 0}
        </p>

        <button onclick="reportUser('${donorId}')">
          🚫 Report User
        </button>

        <hr>

      </div>
    `;
  }

});
if (!found) {
    results.innerHTML = `
        <div class="card">
            <h3>❌ No Donors Found</h3>
            <p>Try another blood group or location.</p>
        </div>
    `;
}


});

}

// REPORT USER

window.reportUser = async function(donorId) {

const donorRef = doc(db, "donors", donorId);

await updateDoc(donorRef, {
reports: increment(1),
trustScore: increment(-10)
});

alert("User reported successfully 🚫");

location.reload();
};

// DARK MODE

const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {

if (localStorage.getItem("theme") === "dark") {
document.body.classList.add("dark-mode");
darkBtn.innerHTML = "☀️ Light Mode";
}

darkBtn.addEventListener("click", () => {

```
document.body.classList.toggle("dark-mode");

if (document.body.classList.contains("dark-mode")) {

  darkBtn.innerHTML = "☀️ Light Mode";

  localStorage.setItem("theme", "dark");

} else {

  darkBtn.innerHTML = "🌙 Dark Mode";

  localStorage.setItem("theme", "light");
}
```

});

}
async function loadStats() {

  const snapshot =
    await getDocs(collection(db, "donors"));

  let total = 0;

  snapshot.forEach(() => {
    total++;
  });

  const totalDonors =
    document.getElementById("totalDonors");

  if (totalDonors) {
    totalDonors.textContent = total;
  }
}

loadStats();