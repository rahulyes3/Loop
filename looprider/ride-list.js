// ride-list.js - show rides, filter by date, allow booking seats
document.addEventListener('DOMContentLoaded', function(){
  const ridesContainer = document.getElementById('ridesContainer');
  const filterDate = document.getElementById('filterDate');
  const clearFilters = document.getElementById('clearFilters');

  function loadRides(){
    ridesContainer.innerHTML = '';
    const today = new Date();
    const filter = filterDate.value ? new Date(filterDate.value) : today;
    const rides = JSON.parse(localStorage.getItem('rides') || '[]');

    // show rides that are on/after filter date
    const futureRides = rides.filter(r => {
      const rideDate = new Date(r.date + 'T' + (r.time || '00:00'));
      return rideDate >= filter;
    });

    if (futureRides.length === 0){
      ridesContainer.innerHTML = '<p class="small">No rides available right now.</p>';
      return;
    }

    futureRides.forEach((ride, index) => {
      const div = document.createElement('div');
      div.className = 'ride-item';
      div.innerHTML = `
        <strong>Driver:</strong> ${ride.driverName} (${ride.carNumber})<br>
        <strong>From → To:</strong> ${ride.pickup} → ${ride.drop}<br>
        <strong>Seats available:</strong> <span id="seats-${ride.id}">${ride.seats}</span><br>
        <strong>Fare per seat:</strong> $${ride.fare} NZD<br>
        <strong>Date & Time:</strong> ${ride.date} ${ride.time}<br>
        <div class="small">Posted: ${new Date(ride.createdAt).toLocaleString()}</div>
        <div style="margin-top:8px;">
          <label>Seats to book:</label>
          <input type="number" id="book-${ride.id}" min="1" max="${ride.seats}" value="1" style="width:80px; margin-right:8px;" />
          <button data-id="${ride.id}" class="bookBtn">Book Ride</button>
        </div>
      `;
      ridesContainer.appendChild(div);
    });

    // attach book handlers
    document.querySelectorAll('.bookBtn').forEach(btn => {
      btn.addEventListener('click', function(){
        const rideId = this.getAttribute('data-id');
        bookRide(rideId);
      });
    });
  }

  function bookRide(rideId){
    const rides = JSON.parse(localStorage.getItem('rides') || '[]');
    const idx = rides.findIndex(r => r.id === rideId);
    if (idx === -1) return alert('Ride not found');

    const seatsInput = document.getElementById('book-' + rideId);
    const seatsToBook = parseInt(seatsInput.value, 10) || 1;

    if (seatsToBook <= 0) return alert('Enter a valid seat count');
    if (seatsToBook > rides[idx].seats) return alert('Not enough seats available');

    // get passenger details from lastSearch saved earlier on index
    const lastSearch = JSON.parse(localStorage.getItem('lastSearch') || '{}');
    const passengerName = lastSearch.passengerName || lastSearch.passengerEmail || 'Guest';
    const passengerEmail = lastSearch.passengerEmail || '';
    const passengerMobile = lastSearch.passengerMobile || '';

    // reduce seats
    rides[idx].seats = rides[idx].seats - seatsToBook;
    localStorage.setItem('rides', JSON.stringify(rides));

    // save last booking for ride-confirmed page
    const booking = {
      rideId, driverName: rides[idx].driverName, carNumber: rides[idx].carNumber,
      pickup: rides[idx].pickup, drop: rides[idx].drop, fare: rides[idx].fare,
      date: rides[idx].date, time: rides[idx].time,
      passengerName, passengerEmail, passengerMobile, seatsBooked: seatsToBook
    };
    localStorage.setItem('lastBooking', JSON.stringify(booking));

    // OPTIONAL: EmailJS code (commented) - you can enable when ready and add your keys
    /*
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
      to_email: passengerEmail,
      passenger_name: passengerName,
      driver_name: booking.driverName,
      driver_contact: booking.carNumber,
      pickup: booking.pickup,
      drop: booking.drop,
      date: booking.date,
      time: booking.time
    }).then(function(){ console.log('Email sent'); }, function(err){ console.error(err); });
    */

    // show confirmation page
    window.location.href = 'ride-confirmed.html';
  }

  clearFilters.addEventListener('click', function(){ filterDate.value=''; loadRides(); });
  filterDate.addEventListener('change', loadRides);

  loadRides();
});