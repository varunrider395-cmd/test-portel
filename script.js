// 1. Firebase Configuration (Ekdam sahi hai)
const firebaseConfig = {
    apiKey: "AIzaSyBpcGYCDrfTUTSX_b6pmhj1i1rax4Kpang",
    authDomain: "space-academy-8658c.firebaseapp.com",
    databaseURL: "https://space-academy-8658c-default-rtdb.firebaseio.com",
    projectId: "space-academy-8658c",
    storageBucket: "space-academy-8658c.appspot.com",
    messagingSenderId: "457059113649",
    appId: "1:457059113649:web:038f51082d4f8211812090"
};

// 2. Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// 3. Elements
const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit-btn');
const homeSection = document.getElementById('home-section');
const quizSection = document.getElementById('quiz-section');

// 4. Start Button Logic
startBtn.onclick = function() {
    const name = document.getElementById('studentName').value.trim();
    const father = document.getElementById('fatherName').value;
    const sClass = document.getElementById('class').value;
    const roll = document.getElementById('rollNumber').value;

    if (name === "" || father === "" || sClass === "" || roll === "") {
        alert("Hey Brother please fill out the entire form list 😊!");
    } else {
        homeSection.style.display = "none";
        quizSection.style.display = "block";
    }
};

// 5. Submit Button Logic
submitBtn.onclick = function() {
    let score = 0;
    const name = document.getElementById('studentName').value.trim();
    const father = document.getElementById('fatherName').value;
    const sClass = document.getElementById('class').value;
    const roll = document.getElementById('rollNumber').value;

      // Q1: Prithvi ke sabse nazdeek (A - Venus)
    const q1 = document.querySelector('input[name="q1"]:checked');
    if (q1 && q1.value === "A") { score++; }

    // Q2: Prithvi ki bahen (B - Venus)
    const q2 = document.querySelector('input[name="q2"]:checked');
    if (q2 && q2.value === "B") { score++; }

    // Q3: Sabse bada grah (A - Jupiter)
    const q3 = document.querySelector('input[name="q3"]:checked');
    if (q3 && q3.value === "A") { score++; }

    // Q4: Surya ki doori (B - 149.6)
    const q4 = document.querySelector('input[name="q4"]:checked');
    if (q4 && q4.value === "B") { score++; }

    // Q5: Chandra ki doori (C - 3,84,400)
    const q5 = document.querySelector('input[name="q5"]:checked');
    if (q5 && q5.value === "C") { score++; }

    // Q6: Doosra sabse bada upgrah (C - Ganymede)
    const q6 = document.querySelector('input[name="q6"]:checked');
    if (q6 && q6.value === "A") { score++; }

    // Q7: Sabse chamkeela grah (A - Venus)
    const q7 = document.querySelector('input[name="q7"]:checked');
    if (q7 && q7.value === "A") { score++; }

    // Q8: Sabse oopri parat (A - Crust)
    const q8 = document.querySelector('input[name="q8"]:checked');
    if (q8 && q8.value === "A") { score++; }

    // Q9: Bhukamp naapne wala yantra (C - Seismograph)
    const q9 = document.querySelector('input[name="q9"]:checked');
    if (q9 && q9.value === "C") { score++; }

    // Q10: Garam padarth (C - Lava)
    const q10 = document.querySelector('input[name="q10"]:checked');
    if (q10 && q10.value === "C") { score++; }

    // Final Alert (Aapki pasand wala)
    alert("Final Score: " + score + "/10");

    // Line 88 se shuru karein
    db.ref('SpaceAcademy/Results/' + name).set({
        Full_Name: name,
        Father_Name: father,
        Class: sClass,
        Roll_Number: roll,
        Total_Score: score + "/10",
        Submitted_Date: new Date().toLocaleDateString(),
        Submitted_Time: new Date().toLocaleTimeString(),
        // Ye tareeka sabse best hai, koi error nahi aayega
       Answers: {
            "Q01": q1 ? q1.value : "NA",
            "Q02": q2 ? q2.value : "NA",
            "Q03": q3 ? q3.value : "NA",
            "Q04": q4 ? q4.value : "NA",
            "Q05": q5 ? q5.value : "NA",
            "Q06": q6 ? q6.value : "NA",
            "Q07": q7 ? q7.value : "NA",
            "Q08": q8 ? q8.value : "NA",
            "Q09": q9 ? q9.value : "NA",
            "Q10": q10 ? q10.value : "NA"
        }
        
    }).then(() => {
        alert("*Your Data has reached the Instructor, Varun Sir 😇✅*");
        location.reload();
    });
} // Ye wala bracket 'submitBtn.onclick' ko band karega

// Splash Screen Logic (Ise hamesha alag rakhna)
window.onload = function() {
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if(splash) {
            splash.style.transition = "opacity 1s ease";
            splash.style.opacity = "0";
            setTimeout(() => splash.style.display = 'none', 1000);
        }
    }, 6000);
};