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
var arr;
fetch("https://dummyjson.com/products/category/skin-care")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("products");

    data.products.forEach(product => {
      container.innerHTML += `
      <div  style="padding: 16px" class="p-4  border-e border-b  border-yellow-900 hover:shadow-md transition">
          
          <img 
            src="${product.thumbnail}" 
            class="w-full h-[250px] object-contain  "
          >

          <div class="flex justify-between items-center mt-3">
            <h4 class="text-stone-500 text-sm">${product.title}</h4>

            <h4 class="text-stone-500 text-lg">
              $${product.price}
            </h4>
          </div>

          <button style="padding:8px; margin:8px"
          class="mt-3 w-full bg-yellow-900 hover:bg-yellow-500 text-stone-100 py-2 rounded-full text-sm font-medium transition">
    Add to Cart
  </button>

        </div>
      `;
    });
    
  const container2 = document.getElementById("products2");

    data.products.forEach(product => {
      container2.innerHTML += `
        <div  style="padding: 16px" class="p-4  border-e border-b  border-yellow-900 hover:shadow-md transition">
          
          <img 
            src="${product.thumbnail}" 
            class="w-full h-[250px] object-contain  "
          >

          <div class="flex justify-between items-center mt-3">
            <h4 class="text-stone-500 text-sm">${product.title}</h4>

            <h4 class="text-stone-500 text-lg">
              $${product.price}
            </h4>
          </div>

          <button style="padding:8px; margin:8px"
          class="mt-3 w-full bg-yellow-900 hover:bg-yellow-500 text-stone-100 py-2 rounded-full text-sm font-medium transition">
    Add to Cart
  </button>

        </div>
      `;
    });
 

  });
  function goToCart(){ window.location.href="./cart.html"; }
