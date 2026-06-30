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

async function loadStats() {

const donors = await getDocs(collection(db, "donors"));
document.getElementById("donorCount").textContent = donors.size;
const requests = await getDocs(collection(db, "requests"));
document.getElementById("requestCount").textContent = requests.size;

const organDonors = await getDocs(collection(db, "organDonors"));
document.getElementById("organCount").textContent = organDonors.size;

let reportedCount = 0;

donors.forEach((doc) => {
const donor = doc.data();

```
if ((donor.reports || 0) > 0) {
  reportedCount++;
}
```

});

document.getElementById("reportedUsers").textContent = reportedCount;
}

loadStats();
function getBadge(count) {

if (count >= 50) return "👑 Legend Donor";

if (count >= 25) return "💎 Platinum Donor";

if (count >= 10) return "🥇 Gold Donor";

if (count >= 5) return "🥈 Silver Donor";

if (count >= 1) return "🥉 Bronze Donor";

return "🆕 New Donor";

}
