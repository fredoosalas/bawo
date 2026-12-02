
/* =================================
   LUNTIAN - MENU PAGE
   FOOD DISPLAY, DETAILS AND CART
================================= */


/* =================================
   EXISTING FOOD ITEMS
================================= */

const existingFoods = [

    // MAIN DISHES
    {
        name: "Adobo",
        category: "main",
        image: "images/Adobo.jpg",
        description: "A classic Filipino favorite, slow-cooked in a savory blend of soy sauce, vinegar, garlic, and spices."
    },
    {
        name: "Pancit",
        category: "main",
        image: "images/Pancit.jpg",
        description: "Delicious stir-fried noodles mixed with fresh vegetables and savory seasonings, perfect for sharing."
    },
    {
        name: "Sinigang",
        category: "main",
        image: "images/Sinigang.jpg",
        description: "A comforting Filipino sour soup filled with tender ingredients and fresh vegetables."
    },
    {
        name: "Lumpia",
        category: "main",
        image: "images/Lumpia.jpg",
        description: "Crispy golden spring rolls filled with seasoned meat, making every bite deliciously satisfying."
    },
    {
        name: "Crispy Fried Tilapia",
        category: "main",
        image: "images/Tilapia.jpg",
        description: "Golden and crispy fried tilapia, a simple Filipino favorite best enjoyed with warm rice."
    },
    {
        name: "Chicken Adobo",
        category: "main",
        image: "images/ChickenAdobo.jpg",
        description: "Tender chicken simmered in a rich, flavorful sauce with garlic, vinegar, and soy sauce."
    },
    {
        name: "Filipino Spaghetti",
        category: "main",
        image: "images/Spaghetti.jpg",
        description: "A sweet and savory Filipino-style spaghetti topped with delicious sauce and generous servings."
    },
    {
        name: "Menudo",
        category: "main",
        image: "images/Menudo.jpg",
        description: "A hearty Filipino tomato-based stew with tender pork, potatoes, carrots, and flavorful seasonings."
    },
    {
        name: "Chicken Tinola",
        category: "main",
        image: "images/Tinola.jpg",
        description: "A comforting Filipino chicken soup with fresh green papaya and aromatic ginger in a flavorful broth."
    },

    // SNACKS
    {
        name: "Turon",
        category: "snacks",
        image: "images/Turon.jpg",
        description: "Crispy banana rolls coated in caramelized sugar, perfect for a quick snack."
    },
    {
        name: "Banana Cue",
        category: "snacks",
        image: "images/BananaCue.jpg",
        description: "Sweet bananas coated in golden caramelized sugar on a stick."
    },
    {
        name: "Cheese Sticks",
        category: "snacks",
        image: "images/CheeseSticks.jpg",
        description: "Golden and crispy wrappers filled with warm, delicious cheese."
    },
    {
        name: "Siomai",
        category: "snacks",
        image: "images/Siomai.jpg",
        description: "Flavorful steamed dumplings served with a delicious dipping sauce."
    },
    {
        name: "Fish Balls",
        category: "snacks",
        image: "images/FishBalls.jpg",
        description: "Popular Filipino street food served golden and warm with a flavorful dipping sauce."
    },
    {
        name: "Kwek-Kwek",
        category: "snacks",
        image: "images/KwekKwek.jpg",
        description: "Boiled quail eggs coated in orange batter and deep-fried until crispy."
    },
    {
        name: "Calamares",
        category: "snacks",
        image: "images/Calamares.jpg",
        description: "Crispy battered squid rings served with a tasty dipping sauce."
    },
    {
        name: "Potato Fries",
        category: "snacks",
        image: "images/PotatoFries.jpg",
        description: "Golden potato strips seasoned and cooked until perfectly crispy."
    },
    {
        name: "Siopao",
        category: "snacks",
        image: "images/Siopao.jpg",
        description: "A soft and fluffy steamed bun filled with savory, well-seasoned meat. A warm and satisfying Filipino-Chinese favorite, perfect for a quick snack."
    },

    // DESSERTS
    {
        name: "Mango Graham",
        category: "desserts",
        image: "images/MangoGraham.jpg",
        description: "A creamy and refreshing dessert layered with sweet mangoes and graham crackers."
    },
    {
        name: "Halo-Halo",
        category: "desserts",
        image: "images/HaloHalo.jpg",
        description: "A colorful Filipino dessert made with shaved ice, sweet ingredients, and creamy toppings."
    },
    {
        name: "Leche Flan",
        category: "desserts",
        image: "images/LecheFlan.jpg",
        description: "A smooth and creamy Filipino custard dessert topped with golden caramel syrup."
    },
    {
        name: "Mais con Yelo",
        category: "desserts",
        image: "images/MaisConYelo.jpg",
        description: "A refreshing Filipino treat made with sweet corn, shaved ice, milk, and sugar."
    },
    {
        name: "Buko Pandan",
        category: "desserts",
        image: "images/BukoPandan.jpg",
        description: "A creamy dessert with young coconut strips, pandan-flavored jelly, and sweet cream."
    },
    {
        name: "Fruit Salad",
        category: "desserts",
        image: "images/FruitSalad.jpg",
        description: "A sweet and creamy mix of fruits combined with a rich and refreshing dressing."
    },
    {
        name: "Biko",
        category: "desserts",
        image: "images/Biko.jpg",
        description: "A traditional Filipino rice cake made with glutinous rice, coconut milk, and brown sugar. Soft, chewy, and topped with a sweet caramelized coconut layer."
    },
    {
        name: "Maja Blanca",
        category: "desserts",
        image: "images/majablanca.jpg",
        description: "A creamy Filipino coconut pudding made with coconut milk, cornstarch, and sugar, topped with toasted latik. Smooth, sweet, and delightfully refreshing."
    },
    {
        name: "Kutsinta",
        category: "desserts",
        image: "images/kutsinta.jpg",
        description: "A soft and chewy Filipino rice cake made with rice flour and brown sugar, giving it a sweet, caramel-like flavor. Often topped with grated coconut for an extra touch of goodness."
    },

    // DRINKS
    {
        name: "Buko Juice",
        category: "drinks",
        image: "images/bukojuice.jpg",
        description: "A naturally refreshing drink made from fresh young coconut water, often served with tender coconut strips."
    },
    {
        name: "Calamansi Juice",
        category: "drinks",
        image: "images/calamansi.jpg",
        description: "A refreshing citrus drink made from freshly squeezed calamansi, water, and a touch of sweetness."
    },
    {
        name: "Sago't Gulaman",
        category: "drinks",
        image: "images/SagotGulaman.jpg",
        description: "A classic Filipino refreshment with chewy sago pearls and gulaman."
    },
    {
        name: "Lemonade",
        category: "drinks",
        image: "images/Lemonade.jpg",
        description: "A cool and refreshing citrus drink with a bright, sweet, and tangy taste."
    },
    {
        name: "Ice Tea",
        category: "drinks",
        image: "images/icetea.jpg",
        description: "A cool and refreshing brewed tea drink with a light sweetness, served over ice for a simple and satisfying refreshment."
    },
    {
        name: "Pineapple Juice",
        category: "drinks",
        image: "images/pineapple.jpg",
        description: "A tropical drink with a naturally sweet and tangy pineapple flavor."
    },
    {
        name: "Cucumber Lemonade",
        category: "drinks",
        image: "images/Cucumber.jpg",
        description: "A light and refreshing blend of cucumber and lemon with a cooling taste."
    },
    {
        name: "Chocolate Drink",
        category: "drinks",
        image: "images/Chocolate.jpg",
        description: "A creamy chocolate beverage served chilled for a sweet and satisfying refreshment."
    },
    {
        name: "Strawberry Milk",
        category: "drinks",
        image: "images/Strawberry.jpg",
        description: "A creamy and refreshing milk drink with a sweet strawberry flavor."
    }

];


/* =================================
   NEW FOOD ITEMS
================================= */

const newFoods = {

    // MAIN DISHES
    main: [
        {
            name: "Pork Giniling",
            description: "A savory Filipino pork dish cooked with ground pork, potatoes, carrots, and tomato sauce."
        },
        {
            name: "Beef Mechado",
            description: "Tender beef slowly simmered in a rich tomato-based sauce with potatoes, carrots, and bell peppers."
        },
        {
            name: "Pork Afritada",
            description: "A hearty pork stew cooked in tomato sauce with potatoes, carrots, and bell peppers."
        },
        {
            name: "Chicken Curry",
            description: "Tender chicken simmered in a creamy curry sauce with potatoes, carrots, and flavorful spices."
        },
        {
            name: "Pork Humba",
            description: "A sweet and savory Filipino pork dish slowly cooked with soy sauce, vinegar, garlic, and brown sugar."
        },
        {
            name: "Bicol Express",
            description: "A flavorful Filipino dish made with pork, coconut milk, chili, and shrimp paste."
        },
        {
            name: "Pinakbet",
            description: "A traditional Filipino vegetable dish cooked with squash, eggplant, okra, and other fresh vegetables."
        },
        {
            name: "Tortang Talong",
            description: "A Filipino eggplant omelet made with grilled eggplant dipped in beaten egg and pan-fried until golden."
        },
        {
            name: "Fried Chicken",
            description: "Juicy chicken coated in a seasoned crispy breading and fried until golden brown."
        },
        {
            name: "Chop Suey",
            description: "A colorful mix of fresh vegetables stir-fried with a savory sauce and tender pieces of meat."
        },
        {
            name: "Ginisang Monggo",
            description: "A comforting Filipino mung bean stew cooked with garlic, onions, tomatoes, and leafy vegetables."
        }
    ],

    // SNACKS
    snacks: [
        {
            name: "Kamote Cue",
            description: "Sweet potato slices coated in caramelized brown sugar and served on a bamboo stick."
        },
        {
            name: "Maruya (Banana Fritters)",
            description: "Ripe banana slices coated in a light batter and fried until golden and crispy."
        },
        {
            name: "Carioca",
            description: "Chewy Filipino rice balls deep-fried until golden and coated in sweet caramelized sugar."
        },
        {
            name: "Dynamite Cheese Sticks",
            description: "Green chili peppers filled with cheese, wrapped in crispy spring roll wrappers, and fried until golden."
        },
        {
            name: "Tokneneng",
            description: "Boiled chicken eggs coated in orange-colored batter and deep-fried until crispy."
        },
        {
            name: "Chicken Nuggets",
            description: "Bite-sized pieces of tender chicken coated in crispy breading and fried until golden."
        },
        {
            name: "Lumpiang Togue",
            description: "Crispy Filipino spring rolls filled with fresh bean sprouts and mixed vegetables."
        },
        {
            name: "Potato Cheese Balls",
            description: "Soft mashed potato balls filled with melted cheese and coated in a crispy golden crust."
        },
        {
            name: "Empanada",
            description: "A golden pastry filled with a savory mixture of meat and vegetables."
        },
        {
            name: "Puto Cheese",
            description: "Soft and fluffy Filipino steamed rice cakes topped with a slice of cheese."
        },
        {
            name: "Taho",
            description: "A warm Filipino treat made with soft silken tofu, sweet arnibal syrup, and chewy sago pearls."
        }
    ],

    // DESSERTS
    desserts: [
        {
            name: "Puto",
            description: "Soft and fluffy Filipino steamed rice cakes with a lightly sweet flavor."
        },
        {
            name: "Sapin-Sapin",
            description: "A colorful Filipino layered rice cake made with glutinous rice flour and coconut milk."
        },
        {
            name: "Cassava Cake",
            description: "A rich and chewy Filipino cake made with grated cassava, coconut milk, and a creamy topping."
        },
        {
            name: "Ube Halaya",
            description: "A smooth and creamy Filipino dessert made from purple yam, milk, and sugar."
        },
        {
            name: "Pichi-Pichi",
            description: "A soft and chewy cassava dessert coated with freshly grated coconut."
        },
        {
            name: "Bibingka",
            description: "A traditional Filipino rice cake baked until soft and lightly golden, often topped with cheese."
        },
        {
            name: "Palitaw",
            description: "Chewy Filipino rice cakes made from glutinous rice dough, coated with grated coconut, sugar, and sesame seeds."
        },
        {
            name: "Ginataang Bilo-Bilo",
            description: "A sweet Filipino dessert soup made with chewy rice balls, coconut milk, bananas, and sweet potatoes."
        },
        {
            name: "Banana Pudding",
            description: "A creamy dessert layered with sweet bananas, smooth pudding, and crunchy biscuit pieces."
        },
        {
            name: "Ube Cheese Pandesal",
            description: "Soft purple yam-flavored bread rolls filled with creamy cheese."
        },
        {
            name: "Chocolate Crinkles",
            description: "Soft and fudgy chocolate cookies covered with powdered sugar and baked until crackled."
        }
    ],

    // DRINKS
    drinks: [
        {
            name: "Mango Juice",
            description: "A refreshing tropical drink made with sweet ripe mangoes and served chilled."
        },
        {
            name: "Watermelon Juice",
            description: "A naturally sweet and refreshing drink made from fresh watermelon."
        },
        {
            name: "Orange Juice",
            description: "A refreshing citrus drink made with sweet and tangy oranges."
        },
        {
            name: "Guyabano Juice",
            description: "A creamy and refreshing tropical drink made from ripe guyabano fruit."
        },
        {
            name: "Melon Juice",
            description: "A sweet and refreshing Filipino melon drink served chilled."
        },
        {
            name: "Avocado Shake",
            description: "A creamy and smooth shake made with ripe avocado, milk, and a touch of sweetness."
        },
        {
            name: "Mango Shake",
            description: "A thick and refreshing shake blended with sweet ripe mangoes and milk."
        },
        {
            name: "Banana Smoothie",
            description: "A smooth and creamy drink blended with ripe bananas and milk."
        },
        {
            name: "Iced Coffee",
            description: "A refreshing coffee drink served over ice with a smooth and satisfying flavor."
        },
        {
            name: "Milo Drink",
            description: "A delicious chocolate malt drink made with Milo and milk, served chilled."
        },
        {
            name: "Pandan Cooler",
            description: "A refreshing drink infused with the fragrant aroma and light sweetness of pandan."
        }
    ]

};


/* =================================
   FOOD PRICES
   SUGGESTED PHP PRICES
================================= */

const foodPrices = {

    // MAIN DISHES
    "Adobo": 85,
    "Pancit": 65,
    "Sinigang": 95,
    "Lumpia": 45,
    "Crispy Fried Tilapia": 95,
    "Chicken Adobo": 85,
    "Filipino Spaghetti": 65,
    "Menudo": 85,
    "Chicken Tinola": 85,
    "Pork Giniling": 80,
    "Beef Mechado": 100,
    "Pork Afritada": 85,
    "Chicken Curry": 90,
    "Pork Humba": 90,
    "Bicol Express": 90,
    "Pinakbet": 65,
    "Tortang Talong": 55,
    "Fried Chicken": 85,
    "Chop Suey": 75,
    "Ginisang Monggo": 55,

    // SNACKS
    "Turon": 20,
    "Banana Cue": 20,
    "Cheese Sticks": 35,
    "Siomai": 35,
    "Fish Balls": 20,
    "Kwek-Kwek": 25,
    "Calamares": 55,
    "Potato Fries": 45,
    "Siopao": 35,
    "Kamote Cue": 20,
    "Maruya (Banana Fritters)": 25,
    "Carioca": 20,
    "Dynamite Cheese Sticks": 45,
    "Tokneneng": 25,
    "Chicken Nuggets": 50,
    "Lumpiang Togue": 30,
    "Potato Cheese Balls": 40,
    "Empanada": 40,
    "Puto Cheese": 20,
    "Taho": 30,

    // DESSERTS
    "Mango Graham": 45,
    "Halo-Halo": 65,
    "Leche Flan": 40,
    "Mais con Yelo": 40,
    "Buko Pandan": 45,
    "Fruit Salad": 45,
    "Biko": 25,
    "Maja Blanca": 25,
    "Kutsinta": 20,
    "Puto": 20,
    "Sapin-Sapin": 30,
    "Cassava Cake": 35,
    "Ube Halaya": 40,
    "Pichi-Pichi": 25,
    "Bibingka": 40,
    "Palitaw": 25,
    "Ginataang Bilo-Bilo": 45,
    "Banana Pudding": 45,
    "Ube Cheese Pandesal": 25,
    "Chocolate Crinkles": 20,

    // DRINKS
    "Buko Juice": 30,
    "Calamansi Juice": 25,
    "Sago't Gulaman": 30,
    "Lemonade": 25,
    "Ice Tea": 25,
    "Pineapple Juice": 30,
    "Cucumber Lemonade": 30,
    "Chocolate Drink": 35,
    "Strawberry Milk": 40,
    "Mango Juice": 35,
    "Watermelon Juice": 30,
    "Orange Juice": 30,
    "Guyabano Juice": 35,
    "Melon Juice": 30,
    "Avocado Shake": 50,
    "Mango Shake": 50,
    "Banana Smoothie": 45,
    "Iced Coffee": 45,
    "Milo Drink": 35,
    "Pandan Cooler": 30

};


/* =================================
   COMBINE AND ORGANIZE FOOD ITEMS
================================= */

const allFoods = Object.keys(newFoods).flatMap(category => {

    const existingCategoryFoods = existingFoods.filter(
        food => food.category === category
    );

    const newCategoryFoods = newFoods[category].map(food => ({
        ...food,
        category: category,
        image: ""
    }));

    return [
        ...existingCategoryFoods,
        ...newCategoryFoods
    ];

}).map(food => ({
    ...food,
    price: foodPrices[food.name] || 0
}));


/* =================================
   INITIALIZE MENU SYSTEM
================================= */

function initializeMenu() {

    // Get HTML elements
    const menuGrid = document.getElementById("menuGrid");
    const categoryButtons = document.querySelectorAll(".menu-category");

    const foodModal = document.getElementById("foodModal");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");

    let selectedFood = null;
    let selectedFoodIndex = 0;
    let quantity = 1;
    let cart = [];


    /* =================================
       CATEGORY NAMES
    ================================= */

    const categoryNames = {
        main: "MAIN DISHES",
        snacks: "SNACKS",
        desserts: "DESSERTS",
        drinks: "DRINKS"
    };


    /* =================================
       AVAILABLE ADD-ONS
    ================================= */

    const categoryAddons = {

        main: [
            { name: "Extra Rice", price: 15 },
            { name: "Fried Egg", price: 15 },
            { name: "Extra Sauce", price: 5 }
        ],

        snacks: [
            { name: "Cheese Dip", price: 10 },
            { name: "Extra Sauce", price: 5 }
        ],

        desserts: [
            { name: "Extra Toppings", price: 10 },
            { name: "Extra Cream", price: 10 }
        ],

        drinks: [
            { name: "Extra Pearls", price: 10 },
            { name: "Nata de Coco", price: 10 },
            { name: "Extra Syrup", price: 5 }
        ]

    };


    /* =================================
       DISPLAY FOOD CARDS
    ================================= */

    function displayFoods(category = "all") {

        if (!menuGrid) {
            console.error("Menu container #menuGrid was not found.");
            return;
        }

        const filteredFoods = category === "all"
            ? allFoods
            : allFoods.filter(food => food.category === category);

        menuGrid.innerHTML = filteredFoods.map(food => `

            <div class="food-card"
                 data-category="${food.category}"
                 data-food-name="${food.name}">

                <div class="food-image">

                    ${
                        food.image
                            ? `
                                <img
                                    src="${food.image}"
                                    alt="${food.name}"
                                    loading="lazy">
                              `
                            : `
                                <div class="menu-image-placeholder">
                                    <span>Picture coming soon</span>
                                </div>
                              `
                    }

                </div>

                <div class="food-info">

                    <h3>${food.name}</h3>

                    <p>${food.description}</p>

                    <div class="food-card-bottom">

                        <strong>₱${food.price.toFixed(2)}</strong>

                        <button
                            type="button"
                            class="food-card-add"
                            aria-label="View ${food.name} details">
                            +
                        </button>

                    </div>

                </div>

            </div>

        `).join("");

    }


    /* =================================
       OPEN FOOD DETAILS
    ================================= */

    function openFoodDetails(index) {

        if (!foodModal) return;

        selectedFoodIndex = index;
        selectedFood = allFoods[index];
        quantity = 1;

        if (!selectedFood) return;

        const image = document.getElementById("modalFoodImage");
        const placeholder = document.getElementById("modalImagePlaceholder");

        if (image) {
            image.src = selectedFood.image || "";
            image.alt = selectedFood.name;
            image.style.display = selectedFood.image ? "block" : "none";
        }

        if (placeholder) {
            placeholder.style.display = selectedFood.image ? "none" : "flex";
        }

        const modalCategory = document.getElementById("modalFoodCategory");
        const modalName = document.getElementById("modalFoodName");
        const modalDescription = document.getElementById("modalFoodDescription");
        const modalPrice = document.getElementById("modalFoodPrice");
        const foodQuantity = document.getElementById("foodQuantity");
        const modalCounter = document.getElementById("foodModalCounter");
        const modalAddons = document.getElementById("modalAddons");

        if (modalCategory) {
            modalCategory.textContent = categoryNames[selectedFood.category];
        }

        if (modalName) {
            modalName.textContent = selectedFood.name;
        }

        if (modalDescription) {
            modalDescription.textContent = selectedFood.description;
        }

        if (modalPrice) {
            modalPrice.textContent = `₱${selectedFood.price.toFixed(2)}`;
        }

        if (foodQuantity) {
            foodQuantity.textContent = quantity;
        }

        // Count food items within the selected category
        const categoryFoods = allFoods.filter(
            food => food.category === selectedFood.category
        );

        const categoryPosition = categoryFoods.findIndex(
            food => food.name === selectedFood.name
        );

        if (modalCounter) {
            modalCounter.textContent =
                `${categoryPosition + 1} / ${categoryFoods.length}`;
        }

        // Display category-specific add-ons
        const addons = categoryAddons[selectedFood.category] || [];

        if (modalAddons) {

            modalAddons.innerHTML = addons.map((addon, i) => `

                <label class="addon-option">

                    <input
                        type="checkbox"
                        class="addon-checkbox"
                        data-name="${addon.name}"
                        data-price="${addon.price}"
                        id="addon-${i}">

                    <span>${addon.name}</span>

                    <strong>+₱${addon.price.toFixed(2)}</strong>

                </label>

            `).join("");

        }

        updateModalTotal();

        foodModal.classList.add("active");
        foodModal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

    }


    /* =================================
       UPDATE MODAL TOTAL
    ================================= */

    function updateModalTotal() {

        if (!selectedFood) return;

        const selectedAddons = [
            ...document.querySelectorAll(".addon-checkbox:checked")
        ];

        const addonTotal = selectedAddons.reduce(
            (total, addon) => total + Number(addon.dataset.price),
            0
        );

        const total = (selectedFood.price + addonTotal) * quantity;

        const modalTotalPrice = document.getElementById("modalTotalPrice");

        if (modalTotalPrice) {
            modalTotalPrice.textContent = `₱${total.toFixed(2)}`;
        }

    }


    /* =================================
       CLOSE FOOD DETAILS
    ================================= */

    function closeFoodDetails() {

        if (!foodModal) return;

        foodModal.classList.remove("active");
        foodModal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

    }


    /* =================================
       FOOD CARD CLICK
    ================================= */

    if (menuGrid) {

        menuGrid.addEventListener("click", function(event) {

            const card = event.target.closest(".food-card");

            if (!card) return;

            const index = allFoods.findIndex(
                food => food.name === card.dataset.foodName
            );

            if (index !== -1) {
                openFoodDetails(index);
            }

        });

    }


    /* =================================
       CATEGORY FILTER BUTTONS
    ================================= */

    categoryButtons.forEach(button => {

        button.addEventListener("click", function() {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            displayFoods(this.dataset.category);

        });

    });


    /* =================================
       QUANTITY BUTTONS
    ================================= */

    const increaseQuantity = document.getElementById("increaseQuantity");
    const decreaseQuantity = document.getElementById("decreaseQuantity");

    if (increaseQuantity) {

        increaseQuantity.addEventListener("click", () => {

            quantity++;

            const foodQuantity = document.getElementById("foodQuantity");

            if (foodQuantity) {
                foodQuantity.textContent = quantity;
            }

            updateModalTotal();

        });

    }

    if (decreaseQuantity) {

        decreaseQuantity.addEventListener("click", () => {

            if (quantity > 1) {

                quantity--;

                const foodQuantity = document.getElementById("foodQuantity");

                if (foodQuantity) {
                    foodQuantity.textContent = quantity;
                }

                updateModalTotal();

            }

        });

    }


    /* =================================
       ADD-ON SELECTION
    ================================= */

    const modalAddons = document.getElementById("modalAddons");

    if (modalAddons) {
        modalAddons.addEventListener("change", updateModalTotal);
    }


    /* =================================
       PREVIOUS FOOD
    ================================= */

    const previousFood = document.getElementById("previousFood");

    if (previousFood) {

        previousFood.addEventListener("click", () => {

            if (!selectedFood) return;

            const categoryFoods = allFoods
                .map((food, index) => ({ food, index }))
                .filter(item => item.food.category === selectedFood.category);

            const currentPosition = categoryFoods.findIndex(
                item => item.index === selectedFoodIndex
            );

            const previousPosition =
                (currentPosition - 1 + categoryFoods.length) % categoryFoods.length;

            openFoodDetails(categoryFoods[previousPosition].index);

        });

    }


    /* =================================
       NEXT FOOD
    ================================= */

    const nextFood = document.getElementById("nextFood");

    if (nextFood) {

        nextFood.addEventListener("click", () => {

            if (!selectedFood) return;

            const categoryFoods = allFoods
                .map((food, index) => ({ food, index }))
                .filter(item => item.food.category === selectedFood.category);

            const currentPosition = categoryFoods.findIndex(
                item => item.index === selectedFoodIndex
            );

            const nextPosition =
                (currentPosition + 1) % categoryFoods.length;

            openFoodDetails(categoryFoods[nextPosition].index);

        });

    }


    /* =================================
       ADD TO CART
    ================================= */

    const addToCartBtn = document.getElementById("addToCartBtn");

    if (addToCartBtn) {

        addToCartBtn.addEventListener("click", () => {

            if (!selectedFood) return;

            const selectedAddons = [
                ...document.querySelectorAll(".addon-checkbox:checked")
            ].map(addon => ({
                name: addon.dataset.name,
                price: Number(addon.dataset.price)
            }));

            const addonTotal = selectedAddons.reduce(
                (total, addon) => total + addon.price,
                0
            );

            cart.push({

                name: selectedFood.name,

                price: selectedFood.price,

                quantity: quantity,

                addons: selectedAddons,

                total: (selectedFood.price + addonTotal) * quantity

            });

            updateCart();

            closeFoodDetails();

        });

    }


    /* =================================
       UPDATE CART DISPLAY
    ================================= */

    function updateCart() {

        const cartItems = document.getElementById("cartItems");
        const cartCount = document.querySelector(".cart-count");
        const floatingCartCount = document.getElementById("floatingCartCount");
        const cartTotal = document.getElementById("cartTotal");

        const totalQuantity = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        // Update navigation cart count
        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

        // Update floating cart count
        if (floatingCartCount) {
            floatingCartCount.textContent = totalQuantity;
        }

        // Update cart items
        if (cartItems) {

            if (cart.length === 0) {

                cartItems.innerHTML = `
                    <p class="empty-cart">
                        Your cart is currently empty.
                    </p>
                `;

            } else {

                cartItems.innerHTML = cart.map((item, index) => `

                    <div class="cart-item">

                        <div>

                            <h3>${item.name}</h3>

                            <p>Quantity: ${item.quantity}</p>

                            ${
                                item.addons.length
                                    ? `
                                        <p>
                                            Add-ons:
                                            ${item.addons.map(addon => addon.name).join(", ")}
                                        </p>
                                      `
                                    : `<p>No add-ons</p>`
                            }

                            <strong>₱${item.total.toFixed(2)}</strong>

                        </div>

                        <button
                            type="button"
                            class="remove-cart-item"
                            data-index="${index}">
                            Remove
                        </button>

                    </div>

                `).join("");

            }

        }

        // Calculate and update total price
        const total = cart.reduce(
            (sum, item) => sum + item.total,
            0
        );

        if (cartTotal) {
            cartTotal.textContent = `₱${total.toFixed(2)}`;
        }

    }


    /* =================================
       REMOVE CART ITEM
    ================================= */

    const cartItems = document.getElementById("cartItems");

    if (cartItems) {

        cartItems.addEventListener("click", event => {

            const button = event.target.closest(".remove-cart-item");

            if (!button) return;

            cart.splice(Number(button.dataset.index), 1);

            updateCart();

        });

    }


    /* =================================
       OPEN AND CLOSE CART
    ================================= */

    function openCart() {

        if (cartDrawer) {
            cartDrawer.classList.add("active");
        }

        if (cartOverlay) {
            cartOverlay.classList.add("active");
        }

    }

    function closeCart() {

        if (cartDrawer) {
            cartDrawer.classList.remove("active");
        }

        if (cartOverlay) {
            cartOverlay.classList.remove("active");
        }

    }


    // Open cart using navigation link
    const cartLink = document.querySelector(".cart-link");

    if (cartLink) {

        cartLink.addEventListener("click", event => {

            event.preventDefault();

            openCart();

        });

    }


    // Open cart using floating cart button
    const floatingCartBtn = document.getElementById("floatingCartBtn");

    if (floatingCartBtn) {

        floatingCartBtn.addEventListener("click", openCart);

    }


    // Close cart using close button
    const closeCartBtn = document.getElementById("closeCart");

    if (closeCartBtn) {

        closeCartBtn.addEventListener("click", closeCart);

    }


    // Close cart using overlay
    if (cartOverlay) {

        cartOverlay.addEventListener("click", closeCart);

    }


    /* =================================
       CLOSE FOOD MODAL
    ================================= */

    const closeFoodModal = document.getElementById("closeFoodModal");
    const foodModalOverlay = document.getElementById("foodModalOverlay");

    if (closeFoodModal) {

        closeFoodModal.addEventListener("click", closeFoodDetails);

    }

    if (foodModalOverlay) {

        foodModalOverlay.addEventListener("click", closeFoodDetails);

    }


    /* =================================
       ESCAPE KEY
    ================================= */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeFoodDetails();

            closeCart();

        }

    });


    
/* =================================
   CHECKOUT BUTTON
================================= */

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty. Please add food items first.");

            return;

        }

        // Calculate the overall cart total
        const total = cart.reduce(
            (sum, item) => sum + item.total,
            0
        );

        // Prepare checkout information
        const checkoutData = {
            items: cart,
            total: total
        };

        // Temporarily save cart information
        sessionStorage.setItem(
            "luntianCheckout",
            JSON.stringify(checkoutData)
        );

        // Redirect to checkout page
        window.location.href = "checkout.html";

    });

}



    /* =================================
       INITIAL DISPLAY
    ================================= */

    displayFoods("all");

    updateCart();

} // IMPORTANT: Closes initializeMenu()


// =================================
// START MENU SYSTEM
// =================================

// Works whether this script loads before or after
// the HTML document has finished loading.

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeMenu);

} else {

    initializeMenu();

}