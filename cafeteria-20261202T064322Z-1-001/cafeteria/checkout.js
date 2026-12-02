
document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // 1. GET SAVED CART DATA
    // =================================

    const savedCheckout = sessionStorage.getItem("luntianCheckout");

    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const confirmOrderBtn = document.getElementById("confirmOrderBtn");

    let checkoutData = null;

    try {
        checkoutData = savedCheckout
            ? JSON.parse(savedCheckout)
            : null;
    } catch (error) {
        checkoutData = null;
    }

    const cart = Array.isArray(checkoutData?.items)
        ? checkoutData.items
        : [];

    const formatPrice = (amount) => {
        return `₱${Number(amount || 0).toFixed(2)}`;
    };


    // =================================
    // 2. DISPLAY ORDER SUMMARY
    // =================================

    function displayOrder() {

        checkoutItems.innerHTML = "";

        if (cart.length === 0) {

            checkoutItems.textContent =
                "Your cart is empty. Please return to the menu and add food items.";

            checkoutTotal.textContent = "₱0.00";
            confirmOrderBtn.disabled = true;

            return;
        }

        let total = 0;

        cart.forEach((item) => {

            const itemTotal = Number(item.total) || 0;
            total += itemTotal;

            const itemContainer = document.createElement("div");
            itemContainer.className = "checkout-item";

            const itemDetails = document.createElement("div");
            itemDetails.className = "checkout-item-details";

            const itemName = document.createElement("h3");
            itemName.textContent = item.name;

            const quantity = document.createElement("p");
            quantity.textContent = `Quantity: ${item.quantity}`;

            itemDetails.appendChild(itemName);
            itemDetails.appendChild(quantity);

            // DISPLAY ADD-ONS

            if (Array.isArray(item.addons) && item.addons.length > 0) {

                const addonList = document.createElement("p");

                addonList.textContent = "Add-ons: " +
                    item.addons.map(addon =>
                        `${addon.name} (${formatPrice(addon.price)})`
                    ).join(", ");

                itemDetails.appendChild(addonList);
            }

            // DISPLAY ITEM PRICE

            const itemPrice = document.createElement("strong");
            itemPrice.textContent = formatPrice(itemTotal);

            itemContainer.appendChild(itemDetails);
            itemContainer.appendChild(itemPrice);

            checkoutItems.appendChild(itemContainer);

        });

        checkoutTotal.textContent = formatPrice(total);
    }

    displayOrder();


    // =================================
    // 3. OTHER ALLERGY FIELD
    // =================================

    const otherAllergy = document.getElementById("otherAllergy");
    const otherAllergyField = document.getElementById("otherAllergyField");
    const otherAllergyText = document.getElementById("otherAllergyText");

    otherAllergy.addEventListener("change", () => {

        otherAllergyField.hidden = !otherAllergy.checked;

        if (!otherAllergy.checked) {
            otherAllergyText.value = "";
        }

    });


    // =================================
    // 4. CONFIRM ORDER
    // =================================

    confirmOrderBtn.addEventListener("click", () => {

        const customerName = document
            .getElementById("customerName")
            .value.trim();

        const specialInstructions = document
            .getElementById("specialInstructions")
            .value.trim();

        // CHECK CUSTOMER NAME

        if (customerName === "") {

            alert("Please enter your full name.");

            document.getElementById("customerName").focus();

            return;
        }

        // CHECK EMPTY CART

        if (cart.length === 0) {

            alert("Your cart is empty. Please add food items first.");

            return;
        }

        // GET SELECTED ALLERGIES

        const selectedAllergies = Array.from(
            document.querySelectorAll(
                'input[name="allergies"]:checked'
            )
        )
        .filter(checkbox => checkbox.value !== "Other")
        .map(checkbox => checkbox.value);

        // CHECK OTHER ALLERGY DETAILS

        if (otherAllergy.checked) {

            const otherValue = otherAllergyText.value.trim();

            if (otherValue === "") {

                alert("Please specify your other allergy.");

                otherAllergyText.focus();

                return;
            }

            selectedAllergies.push(otherValue);
        }

        // CALCULATE FINAL TOTAL

        const finalTotal = cart.reduce(
            (sum, item) => sum + (Number(item.total) || 0),
            0
        );

        // PREPARE ORDER DETAILS

        const orderDetails = {
            customerName: customerName,
            items: cart,
            allergies: selectedAllergies,
            specialInstructions: specialInstructions,
            total: finalTotal
        };

       // =================================
        // 5. DISPLAY SUCCESS POP-UP
        // =================================

        const confirmation = document.createElement("div");
        confirmation.className = "checkout-modal-overlay";

        const modalContent = document.createElement("div");
        modalContent.className = "checkout-success";

        const successHeading = document.createElement("h2");
        successHeading.textContent = "Thank You for Your Order!";

        const successMessage = document.createElement("p");
        successMessage.textContent =
            `Thank you, ${orderDetails.customerName}. Your order details have been confirmed.`;

        const successTotal = document.createElement("strong");
        successTotal.textContent =
            `Order Total: ${formatPrice(orderDetails.total)}`;

        const continueBtn = document.createElement("button");
        continueBtn.textContent = "CONTINUE";

    modalContent.appendChild(successHeading);
    modalContent.appendChild(successMessage);
    modalContent.appendChild(successTotal);
    modalContent.appendChild(continueBtn);

    confirmation.appendChild(modalContent);

    document.body.appendChild(confirmation);


// =================================
// 6. CONTINUE TO HOME PAGE
// =================================

continueBtn.addEventListener("click", () => {

    sessionStorage.removeItem("luntianCheckout");

    window.location.href = "index.html#home";

});

        // =================================
        // 6. CLEAR CART AFTER CONFIRMATION
        // =================================

        sessionStorage.removeItem("luntianCheckout");

        confirmOrderBtn.disabled = true;
        confirmOrderBtn.textContent = "ORDER CONFIRMED";

    });

});
