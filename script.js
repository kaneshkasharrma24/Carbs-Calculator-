const foodData = [
    { name: "Apple", carbs: 25, image: "https://organicmandya.com/cdn/shop/files/Apples_bf998dd2-0ee8-4880-9726-0723c6fbcff3.jpg?v=1721368465&width=1000" },
    { name: "Banana", carbs: 27, image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Bananas_white_background_DS.jpg" },
    { name: "Rice (1 cup)", carbs: 45, image: "https://cdn.loveandlemons.com/wp-content/uploads/2020/03/how-to-cook-rice-500x375.jpg" },
    { name: "Bread (1 slice)", carbs: 15, image: "https://media.istockphoto.com/id/157604392/photo/multigrain-bread-slice.jpg?s=612x612&w=0&k=20&c=T9TBTUGwG3ITYb1RJvzjmTrPx0MXsrCpO2HKTHRXPos=" },
    { name: "Orange", carbs: 12, image: "https://exoticflora.in/cdn/shop/products/exoticflorakinnow_1080x.jpg?v=1620208006" },
    { name: "Potato", carbs: 37, image: "https://m.media-amazon.com/images/I/41QKCkQ2A5L.jpg" },
    { name: "Pasta (1 cup)", carbs: 43, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0o_keNb6TAkWZmu3vs6mB1w1ONjN7uasXdQ&s" }
];

let currentFood = {};
let score = 0;
let secondChance = false; // Flag to track second attempt

function newFood() {
    currentFood = foodData[Math.floor(Math.random() * foodData.length)];
    document.getElementById("food-item").innerText = currentFood.name;
    document.getElementById("food-image").src = currentFood.image;
    document.getElementById("message").innerText = "";
    document.getElementById("guess").value = "";
    secondChance = false; // Reset second attempt

    // Remove previous correct answer display
    const correctAnswer = document.getElementById("correct-answer");
    if (correctAnswer) correctAnswer.remove();
}

function checkGuess() {
    let userGuess = parseInt(document.getElementById("guess").value);
    let messageElement = document.getElementById("message");

    if (isNaN(userGuess)) {
        messageElement.innerText = "⚠️ Please enter a valid number!";
        return;
    }

    if (userGuess === currentFood.carbs) {
        messageElement.innerText = "🎉 Correct! Well done!";
        messageElement.classList.add("correct");
        score++;
        document.getElementById("score").innerText = score;
        setTimeout(newFood, 2000); // Move to next food after 2 sec
        return;
    } 

    if (!secondChance) {
        // First wrong attempt
        if (Math.abs(userGuess - currentFood.carbs) <= 5) {
            messageElement.innerText = "🔥 Close! Try one more time!";
        } else if (userGuess > currentFood.carbs) {
            messageElement.innerText = "📉 Too high! Try one more time!";
        } else {
            messageElement.innerText = "📈 Too low! Try one more time!";
        }
        secondChance = true; // Allow second attempt
    } else {
        // Second wrong attempt
        messageElement.innerText = "❌ Wrong guess!";
        messageElement.classList.add("wrong");

        // Show the correct answer
        let correctAnswer = document.createElement("p");
        correctAnswer.innerText = `✅ Correct Answer: ${currentFood.carbs}g`;
        correctAnswer.classList.add("correct-answer");
        correctAnswer.id = "correct-answer";
        document.getElementById("game-container").appendChild(correctAnswer);

        setTimeout(newFood, 3000); // Move to next food after 3 sec
    }
}

// Load the first food item when the page loads
newFood();
