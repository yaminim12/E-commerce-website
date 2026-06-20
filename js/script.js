const products = [

{
id:1,
name:"Smart Watch",
price:2999,
image:"https://suprememobiles.in/cdn/shop/files/Watchseries11-2_9d39f6a5-6f74-47f2-9721-26ca12d084f5.webp?v=1757920176&width=1100/300"
},

{
id:2,
name:"Headphones",
price:1999,
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_zNqpSnrXwSmax8sGQxZn5RzO-4jOWbYEKA&s/400/300"
},

{
id:3,
name:"Shoes",
price:1499,
image:"https://bugattishoes.in/cdn/shop/files/322-A9S01-6900-4100.jpg?v=1762412735/400/300"
},

{
id:4,
name:"Backpack",
price:999,
image:"https://genietravel.com/cdn/shop/files/13_c457f37a-da03-4025-bc90-0e405b21b44b.jpg?v=1720518555/400/300"
}

];

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

function displayProducts(){

const container =
document.getElementById("products");

if(!container) return;

container.innerHTML="";

products.forEach(product=>{

container.innerHTML += `

<div class="card">

<img src="${product.image}" alt="${product.name}" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x220?text=${encodeURIComponent(product.name)}'" />

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

</div>

`;

});

}

function addToCart(id){

const product =
products.find(p=>p.id===id);

cart.push(product);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

updateCartCount();

alert("Added To Cart");

}

function updateCartCount(){

const count =
document.getElementById("cartCount");

if(count)
count.innerText = cart.length;

}

function displayCart(){

const cartItems =
document.getElementById("cartItems");

const total =
document.getElementById("total");

if(!cartItems) return;

cartItems.innerHTML="";

let grandTotal = 0;

cart.forEach((item,index)=>{

grandTotal += item.price;

cartItems.innerHTML += `

<div class="cart-item">

<span>
${item.name}
(₹${item.price})
</span>

<button
onclick="removeItem(${index})">

Remove

</button>

</div>

`;

});

total.innerText = grandTotal;

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

displayCart();

updateCartCount();

}

function searchProducts(){

const search =
document
.getElementById("search")
.value
.toLowerCase();

const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

const text =
card.innerText.toLowerCase();

card.style.display =
text.includes(search)
? "block"
: "none";

});

}

displayProducts();
updateCartCount();