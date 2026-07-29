const meals=[
{b:"Masala Dosa",l:"Veg Burger + Fries",s:"Cold Coffee",d:"Paneer Pizza"},
{b:"Pancakes",l:"White Sauce Pasta",s:"Garlic Bread",d:"Grilled Sandwich"},
{b:"Idli & Sambar",l:"Farmhouse Pizza",s:"Brownie",d:"Creamy Pasta"},
{b:"Veg Sandwich",l:"Cheese Burger",s:"Cappuccino",d:"Chocolate Dessert"}
];

const btn=document.getElementById("suggestBtn");
const box=document.getElementById("result");
const today=new Date().toDateString();
const saved=JSON.parse(localStorage.getItem("cgMenu"));

function show(menu){
box.innerHTML=`
<h3>🍽 Today's Recommended Menu</h3>
<p><b>Breakfast:</b> ${menu.b}</p>
<p><b>Lunch:</b> ${menu.l}</p>
<p><b>Evening Snack:</b> ${menu.s}</p>
<p><b>Dinner:</b> ${menu.d}</p>`;
}

btn.onclick=()=>{
if(saved && saved.date===today){show(saved.menu);return;}
const menu=meals[Math.floor(Math.random()*meals.length)];
localStorage.setItem("cgMenu",JSON.stringify({date:today,menu}));
show(menu);
};

document.querySelectorAll(".nav-links a").forEach(link=>{
link.onclick=()=>document.querySelectorAll(".nav-links a")
.forEach(a=>a.classList.remove("active"));
link.classList.add("active");
});
const form = document.getElementById("registerForm");
const card = document.getElementById("memberCard");
const message = document.getElementById("message");

const register = () => {

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value;
const confirm = document.getElementById("confirmPassword").value;
const phone = document.getElementById("phone").value.trim();
const dob = document.getElementById("dob").value;
const gender = document.querySelector('input[name="gender"]:checked');
const food = document.getElementById("food").value;
const address = document.getElementById("address").value.trim();
const photo = document.getElementById("photo").files[0];
const terms = document.getElementById("terms").checked;

if(name=="") return message.innerText="Enter your name.";
if(!email.includes("@")) return message.innerText="Enter a valid email.";
if(password.length<6) return message.innerText="Password must be at least 6 characters.";
if(password!==confirm) return message.innerText="Passwords do not match.";
if(phone.length!=10) return message.innerText="Enter a valid mobile number.";
if(dob=="") return message.innerText="Select your date of birth.";
if(!gender) return message.innerText="Select your gender.";
if(food=="") return message.innerText="Select your favourite food.";
if(address=="") return message.innerText="Enter your address.";
if(!terms) return message.innerText="Accept the Terms & Conditions.";

message.innerText="";

const user={
name,email,phone,dob,
gender:gender.value,
food,address,
photo:photo?URL.createObjectURL(photo):""
};

localStorage.setItem("member",JSON.stringify(user));

showCard(user);

};

document.getElementById("registerBtn").addEventListener("click",register);

const showCard=(user)=>{

card.innerHTML=`
<div class="member-card">

${user.photo?`<img src="${user.photo}">`:""}

<h3>${user.name}</h3>

<p><b>Email:</b> ${user.email}</p>

<p><b>Phone:</b> ${user.phone}</p>

<p><b>DOB:</b> ${user.dob}</p>

<p><b>Gender:</b> ${user.gender}</p>

<p><b>Favourite Food:</b> ${user.food}</p>

<p><b>Address:</b> ${user.address}</p>

</div>
`;

};

const savedMember = JSON.parse(localStorage.getItem("member"));

if(savedMember){
    showCard(savedMember);
}

