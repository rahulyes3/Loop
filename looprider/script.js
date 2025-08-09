// script.js - passenger main behaviour
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('passengerForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();

    const passengerName = document.getElementById('passengerName').value.trim();
    const passengerEmail = document.getElementById('passengerEmail').value.trim();
    const passengerMobile = document.getElementById('passengerMobile').value.trim();
    const from = document.getElementById('from').value.trim();
    const to = document.getElementById('to').value.trim();
    const seatsToBook = parseInt(document.getElementById('seatsToBook').value, 10);

    // Save a quick 'search' so ride-list can pre-filter if needed
    const lastSearch = { passengerName, passengerEmail, passengerMobile, from, to, seatsToBook, time: new Date().toISOString() };
    localStorage.setItem('lastSearch', JSON.stringify(lastSearch));

    // Redirect to ride list page where passenger can pick a ride
    window.location.href = 'ride-list.html';
  });
});