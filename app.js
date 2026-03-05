import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// --- ⚙️ Firebase Configuration ---
const firebaseConfig = {
    apiKey: "AIzaSyBlGjghHZbCh_P5BoMf4mZYq_meu-WliEE",
    authDomain: "lumina-tech-2ed49.firebaseapp.com",
    projectId: "lumina-tech-2ed49",
    storageBucket: "lumina-tech-2ed49.firebasestorage.app",
    messagingSenderId: "389911224432",
    appId: "1:389911224432:web:142b7ee657ee8dda96d4b5",
    measurementId: "G-X33MGEL44P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- 📱 Mobile Menu Logic ---
const menuBtn = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (menuBtn && mobileMenu) {
    // Toggle Menu on Click
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
    });

    // Close menu when any link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
        });
    });
}

// --- 📩 Firebase Form Submission ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // UI Feedback
        console.log("Submit Button Clicked!");

        // Get Input Values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        try {
            // Add Data to Firestore
            await addDoc(collection(db, "messages"), {
                name: name,
                email: email,
                message: message,
                submittedAt: new Date().toLocaleString()
            });

            alert("সফলভাবে পাঠানো হয়েছে!");
            contactForm.reset();
        } catch (error) {
            console.error("Firebase Error:", error);
            alert("দুঃখিত, কোনো সমস্যা হয়েছে: " + error.message);
        }
    });
} else {
    console.warn("Form not found! Please check if your HTML Form has ID 'contactForm'.");
}