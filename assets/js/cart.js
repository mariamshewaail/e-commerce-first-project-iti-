

      let cartItemsContainer = document.getElementById("cart-items");
      let totalPriceElement = document.getElementById("total-price");

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      function renderCart() {
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
          cartItemsContainer.innerHTML =
            '<p class="text-lg text-gray-600">Your cart is empty</p>';
          totalPriceElement.innerText = "$0";
          return;
        }

        cart.forEach((item, index) => {
          cartItemsContainer.innerHTML += `
    <div class="flex flex-col md:flex-row gap-4 border-b pb-4  border-yellow-900">

      <img src="${item.images[0]}" 
        class="w-60 h-30 object-contain ">

      <div class="flex-1">
        <h3 class="text-lg font-semibold text-gray-800">${item.name}</h3>
        <p class="text-yellow-700 font-medium mt-1">$${item.price}</p>

        <div class="flex items-center gap-3 mt-3">
          <button onclick="less(${index})"  style="padding:8px 16px"class=" border rounded border-yellow-900 ">-</button>
          <span>${item.amount}</span>
          <button onclick="add(${index})" style="padding:8px 16px"class=" border rounded border-yellow-900 ">+</button>
        </div>

        <button onclick="removeFromCart(${index})"
          class="text-red-500 text-sm mt-3 hover:underline">
          Remove
        </button>
      </div>

      <div class="font-semibold text-lg text-right">
        $${item.price * item.amount}
      </div>

    </div>
    `;
        });

        let total = cart.reduce(
          (sum, item) => sum + item.price * item.amount,
          0,
        );
        totalPriceElement.innerText = "$" + total;
      }

      function add(index) {
        cart[index].amount++;
        updateCart();
      }

      function less(index) {
        if (cart[index].amount === 1) {
          removeFromCart(index);
        } else {
          cart[index].amount--;
          updateCart();
        }
      }

      function removeFromCart(index) {
        cart.splice(index, 1);
        updateCart();
      }

      function updateCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      }
      function gotocheck() {
            if (cart.length === 0) {
               showMessage("cart is empty", "error");
            }
       else {window.location.href = "./checkout.html";}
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
      function goToCart(){ window.location.href="./cart.html"; }
      renderCart();
      

