function loadPage(event, page) {
  event.preventDefault();
  
  fetch(page)
    .then(res => res.text())
    .then(html => {
      document.getElementById('content').innerHTML = html;

      // ✅ Appeler initReservationForm après que le DOM est mis à jour
      if (page === 'reservation.html') {
        initReservationForm();
      }
    });
}

// ================== RÉSERVATIONS ==================

let reservations = [];

// Charger depuis localStorage
if (localStorage.getItem("reservations")) {
  reservations = JSON.parse(localStorage.getItem("reservations"));
}

// Appelée quand reservation.html est chargée
function initReservationForm() {
  const form = document.getElementById("reservationForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const errorEl = document.getElementById("reservationError");
    const successEl = document.getElementById("reservationSuccess");

    errorEl.textContent = "";
    successEl.textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;
    const message = document.getElementById("message").value.trim();

    if (!date || !time) {
      errorEl.textContent = "Veuillez choisir une date et une heure.";
      return;
    }

    const selectedDate = new Date(date);
    const day = selectedDate.getDay(); // 0=dimanche, 1=lundi, 2=mardi...

    // ❌ Lundi (1) et Mardi (2) fermés
    if (day === 1 || day === 2) {
      errorEl.textContent =
        "Lo sentimos el establecimiento esta cerrado el lunes y martes.";
      return;
    }

    // ⏰ Heures autorisées : 08:00 → 04:00
    const [hours, minutes] = time.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes;

    const minTime = 20 * 60;   // 20:00 = 1200
    const maxTime = 4 * 60;   // 04:00 = 240 (le lendemain)

    const isValidTime =
      totalMinutes >= minTime || totalMinutes <= maxTime;

    if (!isValidTime) {
      errorEl.textContent =
        "Los reservacion son posible entre 20:00 hasta 04:00 de la mañana.";
      return;
    }

    // ✅ Si tout est OK
    const reservation = {
      name,
      email,
      phone,
      date,
      time,
      guests,
      message,
      createdAt: new Date().toISOString()
    };

    reservations.push(reservation);
    localStorage.setItem("reservations", JSON.stringify(reservations));

    
     showPopup();


    form.reset();

    console.log("Réservations actuelles :", reservations);
  });
}

// Pour debug
function getReservations() {
  return JSON.parse(localStorage.getItem("reservations")) || [];
}






const ADMIN_PASSWORD = "gisheitana2026"; // 🔒 change-le

function adminLogin() {
  const pwd = prompt("Escribe el codigo de accesso :");
  if (pwd === ADMIN_PASSWORD) {
    document.getElementById("adminArea").style.display = "block";
    alert("Accès admin autorisé");
  } else {
    alert("Mot de passe incorrect");
  }
}



function showReservations() {
  const container = document.getElementById("allReservations");
  const allRes = JSON.parse(localStorage.getItem("reservations")) || [];

  if (allRes.length === 0) {
    container.innerHTML = "<p>Aucune réservation pour le moment.</p>";
    return;
  }

  container.innerHTML = allRes.map(r => `
    <div style="border:1px solid #d4af37; padding:10px; margin:10px 0;">
      <strong>Nombre :</strong> ${r.name}<br>
      <strong>Email :</strong> ${r.email}<br>
      <strong>Telefono :</strong> ${r.phone}<br>
      <strong>Fecha de reserva :</strong> ${r.date}<br>
      <strong>Hora :</strong> ${r.time}<br>
      <strong>Personas :</strong> ${r.guests}<br>
      <strong>Message :</strong> ${r.message || "-"}<br>
      <em>Creado el : ${new Date(r.createdAt).toLocaleString()}</em>
    </div>
  `).join("");
}
 

function showPopup() {
  document.getElementById("reservationPopup").style.display = "flex";
}

function closePopup() {
  document.getElementById("reservationPopup").style.display = "none";
}


function clearReservations() {
  localStorage.removeItem("reservations");
  document.getElementById("allReservations").innerHTML =
    "<p>Toutes les réservations ont été supprimées.</p>";
}









