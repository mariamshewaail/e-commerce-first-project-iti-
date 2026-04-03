const product = JSON.parse(localStorage.getItem("product"));
const container = document.getElementById("details");

const skinCare = [
  { id: 1, name: "Hydrating Face Cream", price: 25, amount: 1, images: ["./assets/images/skin1 5.png","./assets/images/skin11.webp","./assets/images/skin12.webp","./assets/images/skin13.webp"] },
  { id: 2, name: "Vitamin C Serum", price: 30, amount: 1, images: ["./assets/images/skin2 5.png","./assets/images/skin21.webp","./assets/images/skin22.webp","./assets/images/skin23.webp"] },
  { id: 3, name: "Gentle Cleanser", price: 18, amount: 1, images: ["./assets/images/skin3 5.png","./assets/images/skin31.webp","./assets/images/skin32.webp","./assets/images/skin33 1.png"] }
];

const hairCare = [
  { id: 4, name: "Repair Shampoo", price: 20, amount: 1, images: ["./assets/images/hair1 5.png","./assets/images/hair11.webp","./assets/images/hair12.webp","./assets/images/hair13.webp"] },
  { id: 5, name: "Hair Mask", price: 28, amount: 1, images: ["./assets/images/hair2 5.png","./assets/images/hair21.webp","./assets/images/hair22.webp","./assets/images/hair23.webp"] },
  { id: 6, name: "Argan Oil", price: 22, amount: 1, images: ["./assets/images/hair3 5.png","./assets/images/hair31.webp","./assets/images/hair32.webp","./assets/images/hair33.webp"] }
];

const bodyCare = [
  { id: 7, name: "Body Lotion", price: 15, amount: 1, images: ["./assets/images/body1 5.png","./assets/images/body11.webp","./assets/images/body12.webp","./assets/images/body13.webp"] },
  { id: 8, name: "Body Scrub", price: 19, amount: 1, images: ["./assets/images/body2 5.png","./assets/images/body21.webp","./assets/images/body22.webp","./assets/images/body23.webp"] },
  { id: 9, name: "Shower Gel", price: 12, amount: 1, images: ["./assets/images/body3 5.png","./assets/images/body31.webp","./assets/images/body32.webp","./assets/images/body33.webp"] }
];

const allProducts = [...skinCare, ...hairCare, ...bodyCare];

container.innerHTML = `
  <div class="flex flex-col lg:flex-row gap-10 rounded-lg shadow">
    <div class="flex gap-4">
      <div class="flex flex-col justify-between" style="padding:20px;">
        ${product.images.slice(1).map(img => `<img src="${img}" onclick="change('${img}')" class="w-30 h-30 border-2 border-gray-600 object-cover cursor-pointer hover:border-yellow-500 rounded">`).join('')}
      </div>
      <div class="flex-1" style="padding:20px;">
        <img id="mainImage" src="${product.images[0]}" class="w-full h-[400px] object-cover rounded">
      </div>
    </div>
    <div class="flex-1 flex flex-col justify-start" style="padding:8px 16px;">
      <div class="flex w-full justify-between" style="margin:20px 0">
        <h2 class="text-3xl font-semibold mb-4 text-black">${product.name}</h2>
        <p class="text-2xl text-black font-medium mb-6">$${product.price}</p>
      </div>
      <h2 style="padding:8px 0" class="text-start text-2xl text-yellow-900 font-semibold mb-4">Description</h2>
      <p style="padding:8px 0" class="mt-6 text-gray-700 text-start">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        Curabitur lacinia est at quam feugiat, eget facilisis lorem feugiat.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        Curabitur lacinia est at quam feugiat, eget facilisis lorem feugiat.
      </p>
      <button style="padding:8px; margin:8px" class="mt-3 w-full bg-yellow-900 hover:bg-yellow-500 text-stone-100 py-2 rounded-full text-sm font-medium transition" onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    </div>
  </div>
`;

const thumbnails = container.querySelectorAll('img.cursor-pointer');
const mainImage = document.getElementById('mainImage');
thumbnails.forEach(th => {
  th.addEventListener('click', () => {
    mainImage.src = th.src;
  });
});

function change(img){
  mainImage.src = img;
}

const cont = document.getElementById("cont");
bodyCare.forEach((ele) => {
  cont.innerHTML += `
    <div onclick="goToDetails(${ele.id})" style="padding:16px" class="p-4 border-e border-b border-yellow-900 hover:shadow-md transition cursor-pointer">
      <img src="${ele.images[0]}" class="w-full h-[250px] object-contain">
      <div class="flex justify-between items-center mt-3">
        <h4 class="text-stone-500 text-sm">${ele.name}</h4>
        <h4 class="text-stone-500 text-lg">$${ele.price}</h4>
      </div>
      <button style="padding:8px; margin:8px" onclick="addToCart(${ele.id})" class="mt-3 w-full bg-yellow-900 hover:bg-yellow-500 text-stone-100 py-2 rounded-full text-sm font-medium transition">
        Add to Cart
      </button>
    </div>
  `;
});

function goToDetails(id) {
  const product = allProducts.find(p => p.id === id);
  localStorage.setItem("product", JSON.stringify(product));
  window.location.href = "productdetail.html";
}

function addToCart(productId){
  const product = allProducts.find(p => p.id === productId);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.id === product.id);

  if(existing){
           showMessage("This product is already in the cart!", "error");
  } else {
    product.amount = 1;
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showMessage("Product added successfully!", "success");
  }
}
function showMessage(text, type = "success") {
  const message = document.getElementById("message");
  message.textContent = text;

  if (type === "success") message.className = "fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg opacity-100 transition-opacity duration-300 z-50";
  else if (type === "error") message.className = "fixed top-5 right-5 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg opacity-100 transition-opacity duration-300 z-50";


  setTimeout(() => {
    message.className = message.className.replace("opacity-100", "opacity-0");
  }, 3000);
}
function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cart-count");
  if(cartCount) cartCount.textContent = cart.length;
}

updateCartCount();

function goToCart(){ 
  window.location.href="./cart.html"; 
}