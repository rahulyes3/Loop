// driver.js - save driver offered rides into localStorage
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('driverForm');
  const stopDetails = document.getElementById('stopDetails'); // placeholder if future
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const driverName = document.getElementById('driverName').value.trim();
    const carNumber = document.getElementById('carNumber').value.trim();
    const pickup = document.getElementById('pickup').value.trim();
    const drop = document.getElementById('drop').value.trim();
    const seats = parseInt(document.getElementById('seats').value, 10) || 1;
    const fare = parseFloat(document.getElementById('fare').value) || 0;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    const ride = {
      id: 'LR' + Date.now(),
      driverName, carNumber, pickup, drop, seats, fare, date, time, createdAt: new Date().toISOString()
    };

    const rides = JSON.parse(localStorage.getItem('rides') || '[]');
    rides.push(ride);
    localStorage.setItem('rides', JSON.stringify(rides));

    alert('✅ Ride Offered Successfully! It will appear in Available Rides (future dates only).');
    form.reset();
  });
});