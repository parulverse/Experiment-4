<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Playing Card Collection</title>
<style>
    body {
        font-family: Arial, sans-serif;
        padding: 20px;
        background-color: #f0f0f0;
    }
    h2 {
        text-align: center;
    }
    input, button {
        padding: 5px;
        margin: 5px;
    }
    table {
        border-collapse: collapse;
        width: 100%;
        margin-top: 20px;
        background-color: #fff;
    }
    th, td {
        border: 1px solid #000;
        padding: 10px;
        text-align: center;
    }
    th {
        background-color: #007BFF;
        color: white;
    }
    button {
        cursor: pointer;
    }
    .btn-edit {
        background-color: #28a745;
        color: white;
    }
    .btn-delete {
        background-color: #dc3545;
        color: white;
    }
</style>
</head>
<body>

<h2>Playing Card Collection</h2>

<div>
    <input type="number" id="cardId" placeholder="Card ID">
    <input type="text" id="cardSuit" placeholder="Suit (Hearts, Spades...)">
    <input type="text" id="cardRank" placeholder="Rank (A, 2, 10, K...)">
    <button onclick="addOrUpdateCard()">Add / Update Card</button>
</div>

<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Suit</th>
            <th>Rank</th>
            <th>Actions</th>
        </tr>
    </thead>
    <tbody id="cardTableBody">
    </tbody>
</table>

<script>
    // Load cards from localStorage or initialize
    let cards = JSON.parse(localStorage.getItem('cards')) || [
        { id: 1, suit: 'Hearts', rank: 'A' },
        { id: 2, suit: 'Spades', rank: 'K' },
        { id: 3, suit: 'Diamonds', rank: '10' }
    ];

    // Display cards in table
    function displayCards() {
        const tbody = document.getElementById('cardTableBody');
        tbody.innerHTML = '';
        cards.forEach(card => {
            const row = tbody.insertRow();
            row.insertCell(0).innerText = card.id;
            row.insertCell(1).innerText = card.suit;
            row.insertCell(2).innerText = card.rank;
            row.insertCell(3).innerHTML = `
                <button class="btn-edit" onclick="editCard(${card.id})">Edit</button>
                <button class="btn-delete" onclick="deleteCard(${card.id})">Delete</button>
            `;
        });
    }

    // Add or update a card
    function addOrUpdateCard() {
        const id = parseInt(document.getElementById('cardId').value);
        const suit = document.getElementById('cardSuit').value.trim();
        const rank = document.getElementById('cardRank').value.trim();

        if (!id || !suit || !rank) {
            alert('Please fill all fields.');
            return;
        }

        const existingIndex = cards.findIndex(c => c.id === id);
        if (existingIndex !== -1) {
            // Update existing card
            cards[existingIndex] = { id, suit, rank };
            alert('Card updated successfully!');
        } else {
            // Add new card
            cards.push({ id, suit, rank });
            alert('Card added successfully!');
        }

        saveAndDisplay();
        clearInputs();
    }

    // Edit a card
    function editCard(id) {
        const card = cards.find(c => c.id === id);
        if (card) {
            document.getElementById('cardId').value = card.id;
            document.getElementById('cardSuit').value = card.suit;
            document.getElementById('cardRank').value = card.rank;
        }
    }

    // Delete a card
    function deleteCard(id) {
        if (confirm('Are you sure you want to delete this card?')) {
            cards = cards.filter(c => c.id !== id);
            saveAndDisplay();
        }
    }

    // Save to localStorage and refresh table
    function saveAndDisplay() {
        localStorage.setItem('cards', JSON.stringify(cards));
        displayCards();
    }

    // Clear input fields
    function clearInputs() {
        document.getElementById('cardId').value = '';
        document.getElementById('cardSuit').value = '';
        document.getElementById('cardRank').value = '';
    }

    // Initial display
    displayCards();
</script>

</body>
</html>
