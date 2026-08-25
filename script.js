function calculateItemAmount(price, quantity) {
    return price * quantity;
}

function calculateDiscount(subtotal) {
    if (subtotal >= 5000) {
        return subtotal * 0.10;
    } else if (subtotal >= 3000) {
        return subtotal * 0.07;
    } else if (subtotal >= 1000) {
        return subtotal * 0.05;
    } else {
        return 0;
    }
}

function getDeliveryFee(option) {
    switch (option) {
        case "1":
            return 0;
        case "2":
            return 80;
        case "3":
            return 150;
        default:
            return 0;
    }
}

document.getElementById("generateBtn").addEventListener("click", function () {
    const productCount = Number(document.getElementById("productCount").value);
    const productsContainer = document.getElementById("productsContainer");
    const validationMessage = document.getElementById("validationMessage");

    validationMessage.textContent = "";
    productsContainer.innerHTML = "";

    if (!Number.isInteger(productCount) || productCount <= 0) {
        validationMessage.textContent =
            "Please enter a valid positive number of products.";
        return;
    }

    for (let i = 0; i < productCount; i++) {
        const productDiv = document.createElement("div");

        productDiv.innerHTML = `
            <h3>Product ${i + 1}</h3>

            <label for="productName-${i}">Product Name</label>
            <input type="text" id="productName-${i}">
            <br>

            <label for="productPrice-${i}">Price</label>
            <input type="number" id="productPrice-${i}" min="0.01" step="0.01">
            <br>

            <label for="productQuantity-${i}">Quantity</label>
            <input type="number" id="productQuantity-${i}" min="1">
            <br><br>
        `;

        productsContainer.appendChild(productDiv);
    }
});

document.getElementById("calculateBtn").addEventListener("click", function () {
    const customerName = document.getElementById("customerName").value.trim();
    const productCount = Number(document.getElementById("productCount").value);
    const deliveryOption = document.getElementById("deliveryOption").value;

    const validationMessage = document.getElementById("validationMessage");
    const orderSummary = document.getElementById("orderSummary");

    validationMessage.textContent = "";
    orderSummary.innerHTML = "";

    if (customerName === "") {
        validationMessage.textContent = "Please enter the customer name.";
        return;
    }

    if (!Number.isInteger(productCount) || productCount <= 0) {
        validationMessage.textContent =
            "Please enter a valid positive number of products.";
        return;
    }

    let subtotal = 0;
    let productDetails = "";

    for (let i = 0; i < productCount; i++) {
        const productName =
            document.getElementById(`productName-${i}`).value.trim();

        const price =
            Number(document.getElementById(`productPrice-${i}`).value);

        const quantity =
            Number(document.getElementById(`productQuantity-${i}`).value);

        if (productName === "") {
            validationMessage.textContent =
                `Please enter the name for Product ${i + 1}.`;
            return;
        }

        if (isNaN(price) || price <= 0) {
            validationMessage.textContent =
                `Please enter a valid positive price for Product ${i + 1}.`;
            return;
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            validationMessage.textContent =
                `Please enter a valid positive quantity for Product ${i + 1}.`;
            return;
        }

        const itemAmount = calculateItemAmount(price, quantity);
        subtotal += itemAmount;

        productDetails += `
            <p>
                <strong>${i + 1}. ${productName}</strong><br>
                Price: ₱${price.toFixed(2)}<br>
                Quantity: ${quantity}<br>
                Amount: ₱${itemAmount.toFixed(2)}
            </p>
        `;
    }

    const discount = calculateDiscount(subtotal);

    let discountRate;

    if (subtotal >= 5000) {
        discountRate = 10;
    } else if (subtotal >= 3000) {
        discountRate = 7;
    } else if (subtotal >= 1000) {
        discountRate = 5;
    } else {
        discountRate = 0;
    }

    const deliveryFee = getDeliveryFee(deliveryOption);

    let deliveryType;

    switch (deliveryOption) {
        case "1":
            deliveryType = "Store Pickup";
            break;
        case "2":
            deliveryType = "Standard Delivery";
            break;
        case "3":
            deliveryType = "Express Delivery";
            break;
        default:
            deliveryType = "Unknown";
    }

    const finalAmount = subtotal - discount + deliveryFee;

    orderSummary.innerHTML = `
        <h2>MINI STORE CHECKOUT SYSTEM</h2>

        <p><strong>Customer:</strong> ${customerName}</p>

        ${productDetails}

        <h3>ORDER SUMMARY</h3>

        <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
        <p>Discount Rate: ${discountRate}%</p>
        <p>Discount Amount: ₱${discount.toFixed(2)}</p>
        <p>Delivery Type: ${deliveryType}</p>
        <p>Delivery Fee: ₱${deliveryFee.toFixed(2)}</p>

        <h3>Final Amount: ₱${finalAmount.toFixed(2)}</h3>
    `;
});