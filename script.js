const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzzOcBjKXckhRBvQtFxpZd0OdNEIP07xs0X2ATGfaUAr-pZa4OC5Wgd3nHsmMk3KSVQ/exec'; 
const form = document.getElementById('attendanceForm');
const msg = document.getElementById('responseMsg');

// 1. Auto-detect Agent from URL on Load
window.onload = () => {
    const params = new URLSearchParams(window.location.search);
    const agentName = params.get('name');
    const agentTeam = params.get('team');

    if (agentName && agentTeam) {
        document.getElementById('name').value = agentName;
        document.getElementById('team').value = agentTeam;
        document.getElementById('welcomeMsg').innerText = `Welcome, ${agentName}`;
        document.getElementById('submitBtn').style.display = 'block';
        document.getElementById('status').innerText = `Team: ${agentTeam}`;
    } else {
        document.getElementById('welcomeMsg').innerText = "Invalid QR Code";
        document.getElementById('status').innerText = "Contact Admin for a valid link.";
    }
};

// 2. Capture Location and Submit
form.addEventListener('submit', e => {
    e.preventDefault();
    msg.innerText = "Capturing location...";

    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const locationStr = `https://www.google.com/maps?q=${lat},${lon}`;

        const data = new URLSearchParams();
        data.append('name', document.getElementById('name').value);
        data.append('team', document.getElementById('team').value);
        data.append('location', locationStr);

        fetch(WEB_APP_URL, { method: 'POST', mode: 'no-cors', body: data })
        .then(() => {
            msg.style.color = "green";
            msg.innerText = "Attendance Recorded!";
            document.getElementById('submitBtn').disabled = true;
        });
    }, () => {
        msg.innerText = "Error: GPS must be enabled to check in.";
    });
});