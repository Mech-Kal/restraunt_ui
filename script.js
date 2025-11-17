// --- JSON Menu Data (Embedded for simplicity) ---
const menuItems = [
    { "id": 1, "name": "Cheeseburger", "price": 5.99, "imgSrc": "https://images.unsplash.com/photo-1571091718767-18b5b14c3d4b" },
    { "id": 2, "name": "Pizza", "price": 8.99, "imgSrc": "https://images.unsplash.com/photo-1593560704721-db7868019028" },
    { "id": 3, "name": "Tacos", "price": 3.99, "imgSrc": "https://images.unsplash.com/photo-1551782450-a2132b4fd83c" },
    { "id": 4, "name": "Sushi", "price": 11.99, "imgSrc": "https://images.unsplash.com/photo-1579883584852-520f925a39a0" },
    { "id": 5, "name": "Pasta", "price": 9.99, "imgSrc": "https://images.unsplash.com/photo-1555949258-eb69c65691d9" },
    { "id": 6, "name": "Fried Chicken", "price": 7.99, "imgSrc": "https://images.unsplash.com/photo-1582236611598-a89e93345f65" },
    { "id": 7, "name": "Grilled Cheese Sandwich", "price": 4.99, "imgSrc": "https://images.unsplash.com/photo-1550541740-b6058e5a31a9" },
    { "id": 8, "name": "Steak", "price": 15.99, "imgSrc": "https://images.unsplash.com/photo-1565299624942-438690180900" },
    { "id": 9, "name": "Caesar Salad", "price": 6.99, "imgSrc": "https://images.unsplash.com/photo-1512621776951-a57141f2e225" },
    { "id": 10, "name": "Fish and Chips", "price": 8.49, "imgSrc": "https://images.unsplash.com/photo-1588145210206-8977119f391c" },
    { "id": 11, "name": "Ramen", "price": 9.49, "imgSrc": "https://images.unsplash.com/photo-1569485125219-c29019b7d03a" },
    { "id": 12, "name": "Burrito", "price": 7.49, "imgSrc": "https://source.unsplash.com/random/1920x1080/?burrito" },
    { "id": 13, "name": "Pho", "price": 8.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?pho" },
    { "id": 14, "name": "Pad Thai", "price": 9.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?pad_thai" },
    { "id": 15, "name": "Gyro", "price": 6.49, "imgSrc": "https://source.unsplash.com/random/1920x1080/?gyro" },
    { "id": 16, "name": "Ice Cream", "price": 3.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?ice_cream" },
    { "id": 17, "name": "Smoothie", "price": 4.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?smoothie" },
    { "id": "18", "name": "Apple Pie", "price": 4.49, "imgSrc": "https://source.unsplash.com/random/1920x1080/?apple_pie" },
    { "id": 19, "name": "Chocolate Cake", "price": 5.49, "imgSrc": "https://source.unsplash.com/random/1920x1080/?chocolate_cake" },
    { "id": 20, "name": "Pancakes", "price": 4.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?pancakes" },
    { "id": 21, "name": "Cupcake", "price": 2.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?cupcake" },
    { "id": 22, "name": "Crepes", "price": 5.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?crepes" },
    { "id": 23, "name": "Club Sandwich", "price": 6.99, "imgSrc": "https://source.unsplash.com/random/1920x1080/?club_sandwich" },
    { "id": 24, "name": "Falafel", "price": 5.49, "imgSrc": "https://source.unsplash.com/random/1920x1080/?falafel" },
    { "id": 25, "name": "Curry", "price": 9.49, "imgSrc": "https://source.unsplash.com/random/1920x1080/?curry" }
];

// --- DOM Elements ---
const menuContainer = document.getElementById('menu-container');
const statusContainer = document.getElementById('status-container');
const orderDetails = document.getElementById('order-details');
const thankYouMessage = document.getElementById('thank-you-message');
const startButton = document.getElementById('startButton');

// Status update helper
function updateStatus(message, isError = false) {
    statusContainer.innerHTML = `<p style="color: ${isError ? 'red' : '#4CAF50'}; font-weight: bold;">Status: ${message}</p>`;
}

// --- 1. Get Menu ---
function getMenu() {
    updateStatus("Loading Menu...");
    console.log("-> 1. Getting Menu...");
    
    menuContainer.innerHTML = ''; 
    
    menuItems.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'menu-item';

        // KEEP THE ORIGINAL URL — DO NOT SPLIT
        let displayImgSrc = item.imgSrc || "./images/image2.jpg";

        itemElement.innerHTML = `
            <img src="${displayImgSrc}" alt="${item.name}"
                 onerror="this.onerror=null; this.src='./images/image2.jpg';">
            <h3>${item.name}</h3>
            <p>$${item.price.toFixed(2)}</p>
        `;

        menuContainer.appendChild(itemElement);
    });
    
    updateStatus("Menu Displayed. Ready to Take Order!");
    console.log("✅ Menu Displayed.");
}

// --- 2. Take Order ---
function TakeOrder() {
    updateStatus("Taking Order... (Please wait 2.5s)");
    return new Promise(resolve => {
        console.log("-> 2. TakeOrder() initiated...");
        setTimeout(() => {

            const burgerLikeItems = menuItems.filter(item =>
                item.name.toLowerCase().includes('burger') ||
                item.name.toLowerCase().includes('sandwich')
            );

            const getRandomItem = arr => arr[Math.floor(Math.random() * arr.length)];

            const orderItems = [
                getRandomItem(burgerLikeItems),
                getRandomItem(burgerLikeItems),
                getRandomItem(burgerLikeItems)
            ];

            const order = { items: orderItems };

            orderDetails.innerHTML = `
                <h4>Your Random Order:</h4>
                <ul>
                    ${order.items.map(item => `<li>${item.name} ($${item.price.toFixed(2)})</li>`).join('')}
                </ul>
            `;

            updateStatus("Order Taken! Items selected.");
            console.log("🍔 Order Taken:", order);
            resolve(order);
        }, 2500);
    });
}

// --- 3. Order Preparation ---
function orderPrep(order) {
    updateStatus("Chef is Preparing the Order... (Please wait 1.5s)");
    return new Promise(resolve => {
        console.log("-> 3. orderPrep() initiated...");
        setTimeout(() => {
            const preparationStatus = { order_status: true, paid: false };
            updateStatus("Order Preparation Complete!");
            console.log("👨‍🍳 Order Prepared:", preparationStatus);
            resolve(preparationStatus);
        }, 1500);
    });
}

// --- 4. Pay Order ---
function payOrder(prepStatus) {
    updateStatus("Processing Payment... (Please wait 1.0s)");
    return new Promise(resolve => {
        console.log("-> 4. payOrder() initiated...");
        setTimeout(() => {
            const paymentStatus = { order_status: true, paid: true };
            updateStatus("Payment Successful!");
            console.log("💳 Payment Complete:", paymentStatus);
            resolve(paymentStatus);
        }, 1000);
    });
}

// --- 5. Thank You Message ---
function thankyouFnc() {
    console.log("-> 5. thankyouFnc() called.");
    thankYouMessage.textContent = "🙏 Thank you for eating with us today! Enjoy your meal!";
}

// --- Main Flow ---
async function startRestaurantFlow() {
    startButton.disabled = true;
    thankYouMessage.textContent = "";
    orderDetails.innerHTML = "";

    console.log("--- Starting Restaurant Workflow ---");

    getMenu();

    try {
        const initialOrder = await TakeOrder();
        const prepResult = await orderPrep(initialOrder);
        const paymentResult = await payOrder(prepResult);

        if (paymentResult.paid) thankyouFnc();
        else updateStatus("Payment failed. Please try again.", true);

    } catch (error) {
        updateStatus("An error occurred during the workflow.", true);
        console.error("Workflow Error:", error);
    } finally {
        startButton.disabled = false;
    }
}

// Start Button Click
startButton.addEventListener('click', startRestaurantFlow);
