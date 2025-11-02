<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ticket Booking System</title>
<style>
  body {
    font-family: Arial, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
  }
  .seat-row {
    display: flex;
    justify-content: center;
    margin-bottom: 5px;
  }
  .seat {
    width: 40px;
    height: 40px;
    margin: 3px;
    border-radius: 5px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: white;
  }
  .available { background-color: green; }
  .selected { background-color: blue; }
  .booked { background-color: red; cursor: not-allowed; }
  .legend {
    display: flex;
    gap: 10px;
    margin-top: 20px;
  }
  .legend div {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .legend-color {
    width: 20px;
    height: 20px;
    border-radius: 3px;
  }
  button {
    margin-top: 20px;
    padding: 10px 20px;
    cursor: pointer;
  }
</style>
</head>
<body>

<h2>Ticket Booking System</h2>
<div id="seats-container"></div>
<button onclick="bookSeats()">Book Selected Seats</button>

<div class="legend">
  <div><div class="legend-color" style="background: green;"></div> Available</div>
  <div><div class="legend-color" style="background: blue;"></div> Selected</div>
  <div><div class="legend-color" style="background: red;"></div> Booked</div>
</div>

<script>
const rows = 'ABCDEFGHIJ'.split(''); // Rows A to J
const cols = 10; // 10 seats per row
const bookedSeats = ['B3','C5','D7','H2','H3']; // pre-booked seats
const seatsContainer = document.getElementById('seats-container');

const selectedSeats = new Set();

function createSeats() {
  rows.forEach(row => {
    const rowDiv = document.createElement('div');
    rowDiv.classList.add('seat-row');

    for (let col = 1; col <= cols; col++) {
      const seatId = row + col;
      const seat = document.createElement('div');
      seat.classList.add('seat');
      seat.classList.add(bookedSeats.includes(seatId) ? 'booked' : 'available');
      seat.textContent = seatId; // Show seat number like A1, A2...
      seat.dataset.id = seatId;

      seat.addEventListener('click', () => {
        if(seat.classList.contains('booked')) return;

        if(seat.classList.contains('selected')) {
          seat.classList.remove('selected');
          seat.classList.add('available');
          selectedSeats.delete(seatId);
        } else {
          seat.classList.remove('available');
          seat.classList.add('selected');
          selectedSeats.add(seatId);
        }
      });

      rowDiv.appendChild(seat);
    }

    seatsContainer.appendChild(rowDiv);
  });
}

function bookSeats() {
  selectedSeats.forEach(seatId => {
    const seat = document.querySelector(.seat[data-id="${seatId}"]);
    seat.classList.remove('selected');
    seat.classList.add('booked');
  });
  selectedSeats.clear();
}

createSeats();
</script>
</body>
</html>
