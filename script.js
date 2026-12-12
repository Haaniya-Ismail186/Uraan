document.addEventListener("DOMContentLoaded", function () {

    updateNavbar();

    setupRegister();

    setupLogin();

    setupLogout();

    setupBusinessProfile();

    setupAddProduct();

    setupPricing();

    loadDashboard();

    loadStore();

    loadProfile();

});


function getUsers() {

    return JSON.parse(localStorage.getItem("uraanUsers")) || [];

}


function saveUsers(users) {

    localStorage.setItem("uraanUsers", JSON.stringify(users));

}


function getCurrentEmail() {

    return localStorage.getItem("uraanCurrentUser");

}


function getCurrentUser() {

    const email = getCurrentEmail();

    if (!email) {
        return null;
    }

    const users = getUsers();

    return users.find(user => user.email === email) || null;

}


function updateCurrentUser(updatedUser) {

    const users = getUsers();

    const index = users.findIndex(
        user => user.email === updatedUser.email
    );

    if (index !== -1) {

        users[index] = updatedUser;

        saveUsers(users);

    }

}


/* =========================
   NAVBAR
========================= */

function updateNavbar() {

    const currentUser = getCurrentUser();

    const guestMenus =
        document.querySelectorAll(".guest-menu");

    const userMenus =
        document.querySelectorAll(".user-menu");

    const userNames =
        document.querySelectorAll(".user-name");

    const businessButtons =
        document.querySelectorAll(".business-cta");


    if (currentUser) {

        guestMenus.forEach(menu => {

            menu.style.display = "none";

        });


        userMenus.forEach(menu => {

            menu.style.display = "flex";

        });


        userNames.forEach(name => {

            name.textContent =
                currentUser.name;

        });


        /* Hide Create My Business button */

        businessButtons.forEach(button => {

            button.style.display = "none";

        });

    } else {

        guestMenus.forEach(menu => {

            menu.style.display = "flex";

        });


        userMenus.forEach(menu => {

            menu.style.display = "none";

        });


        /* Show Create My Business button */

        businessButtons.forEach(button => {

            button.style.display = "inline-block";

        });

    }

}


/* =========================
   REGISTER
========================= */

function setupRegister() {

    const form =
        document.getElementById("registerForm");

    if (!form) {
        return;
    }


    form.addEventListener("submit", function (event) {

        event.preventDefault();


        const name =
            document
                .getElementById("registerName")
                .value
                .trim();


        const email =
            document
                .getElementById("registerEmail")
                .value
                .trim()
                .toLowerCase();


        const password =
            document
                .getElementById("registerPassword")
                .value;


        const users =
            getUsers();


        const existingUser =
            users.find(
                user => user.email === email
            );


        if (existingUser) {

            alert(
                "An account with this email already exists. Please login."
            );

            window.location.href =
                "login.html";

            return;

        }


        const newUser = {

            name: name,

            email: email,

            password: password,

            business: {

                businessName: "",

                category: "",

                city: "",

                phone: "",

                description: ""

            },

            products: []

        };


        users.push(newUser);

        saveUsers(users);


        localStorage.setItem(
            "uraanCurrentUser",
            email
        );


        alert(
            "Account created successfully!"
        );


        window.location.href =
            "dashboard.html";

    });

}


/* =========================
   LOGIN
========================= */

function setupLogin() {

    const form =
        document.getElementById("loginForm");

    if (!form) {
        return;
    }


    form.addEventListener("submit", function (event) {

        event.preventDefault();


        const email =
            document
                .getElementById("loginEmail")
                .value
                .trim()
                .toLowerCase();


        const password =
            document
                .getElementById("loginPassword")
                .value;


        const users =
            getUsers();


        const user =
            users.find(
                item =>
                    item.email === email &&
                    item.password === password
            );


        if (!user) {

            alert(
                "Incorrect email or password."
            );

            return;

        }


        localStorage.setItem(
            "uraanCurrentUser",
            user.email
        );


        window.location.href =
            "dashboard.html";

    });

}


/* =========================
   LOGOUT
========================= */

function setupLogout() {

    const logoutButtons =
        document.querySelectorAll(".logout-btn");


    logoutButtons.forEach(button => {

        button.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                localStorage.removeItem(
                    "uraanCurrentUser"
                );


                window.location.href =
                    "index.html";

            }
        );

    });

}


/* =========================
   BUSINESS PROFILE
========================= */

function setupBusinessProfile() {

    const form =
        document.getElementById("businessForm");


    if (!form) {
        return;
    }


    const user =
        getCurrentUser();


    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    const business =
        user.business || {};


    document.getElementById(
        "businessName"
    ).value =
        business.businessName || "";


    document.getElementById(
        "businessCategory"
    ).value =
        business.category || "";


    document.getElementById(
        "businessCity"
    ).value =
        business.city || "";


    document.getElementById(
        "businessPhone"
    ).value =
        business.phone || "";


    document.getElementById(
        "businessDescription"
    ).value =
        business.description || "";


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            user.business = {

                businessName:
                    document
                        .getElementById(
                            "businessName"
                        )
                        .value
                        .trim(),


                category:
                    document
                        .getElementById(
                            "businessCategory"
                        )
                        .value,


                city:
                    document
                        .getElementById(
                            "businessCity"
                        )
                        .value
                        .trim(),


                phone:
                    document
                        .getElementById(
                            "businessPhone"
                        )
                        .value
                        .trim(),


                description:
                    document
                        .getElementById(
                            "businessDescription"
                        )
                        .value
                        .trim()

            };


            updateCurrentUser(user);


            alert(
                "Business profile saved successfully!"
            );

        }
    );

}


/* =========================
   ADD PRODUCT
========================= */

function setupAddProduct() {

    const form =
        document.getElementById(
            "productForm"
        );


    if (!form) {
        return;
    }


    const user =
        getCurrentUser();


    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const imageInput =
                document.getElementById(
                    "productImage"
                );


            const file =
                imageInput
                    ? imageInput.files[0]
                    : null;


            function saveProduct(
                imageData
            ) {

                const product = {

                    id: Date.now(),

                    name:
                        document
                            .getElementById(
                                "productName"
                            )
                            .value
                            .trim(),


                    category:
                        document
                            .getElementById(
                                "productCategory"
                            )
                            .value,


                    cost:
                        Number(
                            document
                                .getElementById(
                                    "costPrice"
                                )
                                .value
                        ),


                    price:
                        Number(
                            document
                                .getElementById(
                                    "sellingPrice"
                                )
                                .value
                        ),


                    sellingPrice:
                        Number(
                            document
                                .getElementById(
                                    "sellingPrice"
                                )
                                .value
                        ),


                    quantity:
                        Number(
                            document
                                .getElementById(
                                    "productQuantity"
                                )
                                .value
                        ),


                    description:
                        document
                            .getElementById(
                                "productDescription"
                            )
                            .value
                            .trim(),


                    image:
                        imageData || ""

                };


                if (!user.products) {

                    user.products = [];

                }


                user.products.push(
                    product
                );


                updateCurrentUser(
                    user
                );


                alert(
                    "Product added successfully!"
                );


                window.location.href =
                    "store.html";

            }


            if (!file) {

                saveProduct("");

                return;

            }


            if (!file.type.startsWith("image/")) {

                alert(
                    "Please select a valid image file."
                );

                return;

            }


            const reader =
                new FileReader();


            reader.onload =
                function (event) {

                    const imageData =
                        event.target.result;


                    saveProduct(
                        imageData
                    );

                };


            reader.onerror =
                function () {

                    alert(
                        "Unable to read the image. Please try again."
                    );

                };


            reader.readAsDataURL(
                file
            );

        }
    );

}


/* =========================
   DASHBOARD
========================= */

function loadDashboard() {

    const user =
        getCurrentUser();


    const totalProducts =
        document.getElementById(
            "totalProducts"
        );


    if (!totalProducts) {
        return;
    }


    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    const products =
        user.products || [];


    totalProducts.textContent =
        products.length;


    const totalOrders =
        document.getElementById(
            "totalOrders"
        );


    const totalSales =
        document.getElementById(
            "totalSales"
        );


    const totalProfit =
        document.getElementById(
            "totalProfit"
        );


    if (totalOrders) {

        totalOrders.textContent =
            "0";

    }


    if (totalSales) {

        totalSales.textContent =
            "Rs. 0";

    }


    if (totalProfit) {

        totalProfit.textContent =
            "Rs. 0";

    }

}


/* =========================
   STORE
========================= */

function loadStore() {

    const container =
        document.getElementById(
            "storeProducts"
        );


    if (!container) {
        return;
    }


    const user =
        getCurrentUser();


    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    const products =
        user.products || [];


    const businessName =
        document.getElementById(
            "storeBusinessName"
        );


    if (businessName) {

        businessName.textContent =
            user.business &&
            user.business.businessName
                ? user.business.businessName
                : "Your Store";

    }


    const emptyStore =
        document.getElementById(
            "emptyStore"
        );


    if (products.length === 0) {

        container.innerHTML = "";


        if (emptyStore) {

            emptyStore.style.display =
                "block";

        }


        return;

    }


    if (emptyStore) {

        emptyStore.style.display =
            "none";

    }


    container.innerHTML = "";


    products.forEach(
        function (product, index) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "product-card";


            let imageHTML = "";


            if (
                product.image &&
                product.image.trim() !== ""
            ) {

                imageHTML = `

                    <div class="product-image">

                        <img
                            src="${product.image}"
                            alt="${product.name || "Product"}"
                        >

                    </div>

                `;

            } else {

                imageHTML = `

                    <div class="product-image product-image-empty">

                        <div class="no-product-image">

                            <span>▣</span>

                            <small>
                                NO IMAGE
                            </small>

                        </div>

                    </div>

                `;

            }


            card.innerHTML = `

                ${imageHTML}


                <div class="product-card-body">

                    <span class="product-category">
                        ${product.category || "Product"}
                    </span>


                    <h3>
                        ${product.name || "Unnamed Product"}
                    </h3>


                    <p class="product-description">
                        ${product.description || "No description added."}
                    </p>


                    <div class="product-info">

                        <div>

                            <small>
                                Price
                            </small>

                            <strong>
                                Rs. ${
                                    product.sellingPrice ||
                                    product.price ||
                                    0
                                }
                            </strong>

                        </div>


                        <div>

                            <small>
                                Quantity
                            </small>

                            <strong>
                                ${product.quantity || 0}
                            </strong>

                        </div>

                    </div>


                    <div class="product-actions">

                        <button
                            type="button"
                            class="btn btn-delete-product"
                            onclick="deleteProduct(${index})"
                        >
                            🗑 Delete
                        </button>

                    </div>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================
   DELETE PRODUCT
========================= */

function deleteProduct(index) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this product?"
        );


    if (!confirmDelete) {
        return;
    }


    const user =
        getCurrentUser();


    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    if (!user.products) {

        user.products = [];

    }


    user.products.splice(
        index,
        1
    );


    updateCurrentUser(
        user
    );


    loadStore();

}


/* =========================
   PROFILE
========================= */

function loadProfile() {

    const user =
        getCurrentUser();


    const profileName =
        document.getElementById(
            "profileName"
        );


    if (!profileName) {
        return;
    }


    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    profileName.textContent =
        user.name;


    const profileEmail =
        document.getElementById(
            "profileEmail"
        );


    if (profileEmail) {

        profileEmail.textContent =
            user.email;

    }


    const profileInitial =
        document.getElementById(
            "profileInitial"
        );


    if (profileInitial) {

        profileInitial.textContent =
            user.name
                .charAt(0)
                .toUpperCase();

    }

}


/* =========================
   PRICING CALCULATOR
========================= */

function setupPricing() {

    const form =
        document.getElementById(
            "pricingForm"
        );


    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const material =
                Number(
                    document
                        .getElementById(
                            "materialCost"
                        )
                        .value
                ) || 0;


            const packaging =
                Number(
                    document
                        .getElementById(
                            "packagingCost"
                        )
                        .value
                ) || 0;


            const other =
                Number(
                    document
                        .getElementById(
                            "otherCost"
                        )
                        .value
                ) || 0;


            const profit =
                Number(
                    document
                        .getElementById(
                            "desiredProfit"
                        )
                        .value
                ) || 0;


            const totalCost =
                material +
                packaging +
                other;


            const suggestedPrice =
                totalCost +
                profit;


            document.getElementById(
                "suggestedPrice"
            ).textContent =
                "Rs. " +
                suggestedPrice.toLocaleString();

        }
    );

}