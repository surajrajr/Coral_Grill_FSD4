const API = "http://localhost:3000/customers";

const meals = [
    { b: "Masala Dosa", l: "Veg Burger", s: "Cold Coffee", d: "Paneer Pizza" },
    { b: "Pancakes", l: "White Sauce Pasta", s: "Garlic Bread", d: "Sandwich" },
    { b: "Idli & Sambar", l: "Farmhouse Pizza", s: "Brownie", d: "Creamy Pasta" },
    { b: "Veg Sandwich", l: "Cheese Burger", s: "Cappuccino", d: "Dessert" }
];

const btn = document.getElementById("suggestBtn");
const box = document.getElementById("result");

const today = new Date().toDateString();

const showMenu = (menu) => {

    box.innerHTML = `
    <h3>🍽 Today's Recommended Menu</h3>
    <p><b>Breakfast:</b> ${menu.b}</p>
    <p><b>Lunch:</b> ${menu.l}</p>
    <p><b>Evening Snack:</b> ${menu.s}</p>
    <p><b>Dinner:</b> ${menu.d}</p>`;

};

btn.addEventListener("click", () => {

    let saved = JSON.parse(localStorage.getItem("cgMenu"));

    if (saved && saved.date == today) {
        showMenu(saved.menu);
        return;
    }

    const menu = meals[Math.floor(Math.random() * meals.length)];

    localStorage.setItem("cgMenu", JSON.stringify({
        date: today,
        menu: menu
    }));

    showMenu(menu);

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document.querySelectorAll(".nav-links a")
            .forEach(a => a.classList.remove("active"));

        link.classList.add("active");

    });

});

const customerList = document.getElementById("customerList");

const displayCustomers = () => {

    fetch(API)
        .then(res => res.json())
        .then(customers => {

            customerList.innerHTML = "";

            customers.forEach(customer => {

                customerList.innerHTML += `
                <div class="customer-card">

                    <h3>${customer.name}</h3>

                    <p><b>Email:</b> ${customer.email}</p>

                    <p><b>Phone:</b> ${customer.phone}</p>

                    <p><b>Favourite Food:</b> ${customer.favoriteFood}</p>

                    <button onclick="editCustomer('${customer._id}')">Edit</button>

                    <button onclick="deleteCustomer('${customer._id}')">Delete</button>

                </div>`;
            });

        });

};

const saveCustomer = () => {

    const id = document.getElementById("customerId").value;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const food = document.getElementById("food").value;
    const message = document.getElementById("message");

    if (name == "") return message.innerText = "Enter Name";
    if (email == "") return message.innerText = "Enter Email";
    if (phone == "") return message.innerText = "Enter Phone";
    if (food == "") return message.innerText = "Select Food";

    message.innerText = "";

    const customer = {
        name,
        email,
        phone,
        favoriteFood: food
    };

    const url = id ? `${API}/${id}` : API;
    const method = id ? "PUT" : "POST";

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(customer)
    })
        .then(res => res.json())
        .then(() => {

            document.getElementById("registerForm").reset();
            document.getElementById("customerId").value = "";

            displayCustomers();

        });

};

document.getElementById("registerBtn")
    .addEventListener("click", saveCustomer);

const editCustomer = (id) => {

    fetch(`${API}/${id}`)
        .then(res => res.json())
        .then(customer => {

            document.getElementById("customerId").value = customer._id;
            document.getElementById("name").value = customer.name;
            document.getElementById("email").value = customer.email;
            document.getElementById("phone").value = customer.phone;
            document.getElementById("food").value = customer.favoriteFood;

        });

};

const deleteCustomer = (id) => {

    fetch(`${API}/${id}`, {
        method: "DELETE"
    })
        .then(res => res.json())
        .then(() => displayCustomers());

};

displayCustomers();