// CREATE MAP

let map = L.map('map').setView([17.3850, 78.4867], 13);

// MAP LAYER

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '© OpenStreetMap contributors'

}).addTo(map);


// LOCATION FUNCTION

function getLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(showPosition);

    }
    else{

        alert("Location access not supported");

    }
}


// SHOW POSITION

function showPosition(position){

    const lat = position.coords.latitude;

    const lng = position.coords.longitude;

    // SHOW LOCATION TEXT

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.display = "none";
    }

    // FETCH NEARBY HOSPITALS

    fetch(`https://overpass-api.de/api/interpreter?data=

    [out:json];

    node

    [amenity=hospital]

    (around:5000,${lat},${lng});

    out;

    `)

    .then(response => response.json())

    .then(data => {

        const hospitalList = document.getElementById("hospitalList");

        hospitalList.innerHTML = "";

        if(data.elements.length === 0){

            hospitalList.innerHTML =

            "<li>No nearby hospitals found.</li>";

            return;
        }

        data.elements.slice(0,5).forEach(hospital => {

            const li = document.createElement("li");

            li.innerHTML = `🏥 ${hospital.tags.name || "Unnamed Hospital"}`;

            hospitalList.appendChild(li);

        });

    });

    document.getElementById("location").innerHTML =

        `Latitude: ${lat.toFixed(4)}
        <br>
        Longitude: ${lng.toFixed(4)}`;

    // MOVE MAP

    map.setView([lat,lng],15);

    // ADD MARKER

    L.marker([lat,lng])

        .addTo(map)

        .bindPopup("🚑 You are here")

        .openPopup();

    // NEARBY HOSPITALS

    L.marker([lat + 0.01, lng + 0.01])

        .addTo(map)

        .bindPopup("🏥 Nearby Hospital");


    // NEARBY POLICE STATION

    L.marker([lat - 0.01, lng - 0.01])

        .addTo(map)

        .bindPopup("🚓 Police Station");

    
}


// SOS BUTTON

document.getElementById("sosBtn")

.addEventListener("click",()=>{

    alert("🚨 SOS ACTIVATED!\nEmergency services located.");

    // CHANGE BUTTON TEXT

    document.getElementById("sosBtn").innerHTML =

    "🚑 SOS ACTIVATED";


    // CHANGE BUTTON COLOR

    document.getElementById("sosBtn").style.background =

    "darkred";

    const siren = new Audio("siren.mp3");

    siren.play();

    // UPDATE STATUS ONLY AFTER SOS
    document.getElementById("statusText").innerHTML =

    "🚑 Ambulance alerted <br> 🚓 Police notified <br> 🏥 Hospitals contacted";

    getLocation();

});

// LOAD LOCATION AUTOMATICALLY

getLocation();

// VOICE ASSISTANT

document.getElementById("voiceBtn")

.addEventListener("click",()=>{

    const speech = new SpeechSynthesisUtterance(

        "Emergency assistance activated. Nearby hospitals and police stations are displayed on the map."

    );

    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);

});

// EMERGENCY SMS DEMO

document.getElementById("smsBtn")

.addEventListener("click",()=>{

    alert(

        "📩 Emergency SMS sent successfully to family members with live location."

    );

});

// CONFIRM BEFORE CALLING

function confirmCall(number, service){

    const userConfirm = confirm(

        `Do you want to call ${service}?`

    );

    if(userConfirm){

        window.location.href = `tel:${number}`;

    }
}

// DARK MODE

document.getElementById("darkModeBtn")

.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

});

// LOAD LOCATION AUTOMATICALLY

getLocation();