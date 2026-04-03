function changephoto(cat) {
    var photo1 = document.getElementById("1");
    var photo2 = document.getElementById("2");
    if (!photo1 || !photo2)
        return;
    if (cat === "face") {
        // photo1.src = "../images/f1.webp";
        // photo2.src = "../images/f2.webp";
        photo2.setAttribute("src", "./assets/images/f2.webp");
        photo1.setAttribute("src", "./assets/images/f1.webp");
    }
    else if (cat === "body") {
        photo2.setAttribute("src", "./assets/images/b1.webp");
        photo1.setAttribute("src", "./assets/images/b2.webp");
    }
    else if (cat === "hair") {
        photo2.setAttribute("src", "./assets/images/h1.webp");
        photo1.setAttribute("src", "./assets/images/h2.jfif");
    }
}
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
  const container = document.getElementById("products");
const allProducts = [...skinCare, ...hairCare];
   allProducts.forEach((ele) => {
  container.innerHTML += `
    <div  style="padding:16px" class="p-4 border-e border-b border-yellow-900 hover:shadow-md transition cursor-pointer">
      <img  onclick="goToDetails(${ele.id})" src="${ele.images[0]}" class="w-full h-[250px] object-contain">
      <div class="flex justify-between items-center mt-3">
        <h4 class="text-stone-500 text-sm">${ele.name}</h4>
        <h4 class="text-stone-500 text-lg">$${ele.price}</h4>
      </div>
      <button style="padding:8px ;margin:16px 0"
       onclick="addToCart(${ele.id})" class="mt-3 w-full bg-yellow-900 hover:bg-yellow-500 text-stone-100 py-2 rounded-full text-sm font-medium transition">
        Add to Cart
      </button>
    </div>
  `;
});
    
 
function goToDetails(id){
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
function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cart-count");
  if(cartCount) cartCount.textContent = cart.length;
}
updateCartCount();
function goToCart(){ window.location.href="./cart.html"; }
function showMessage(text, type = "success") {
  const message = document.getElementById("message");
  message.textContent = text;

  if (type === "success") message.className = "fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg opacity-100 transition-opacity duration-300 z-50";
  else if (type === "error") message.className = "fixed top-5 right-5 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg opacity-100 transition-opacity duration-300 z-50";


  setTimeout(() => {
    message.className = message.className.replace("opacity-100", "opacity-0");
  }, 3000);
}
