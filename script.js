let productsDiv = document.getElementById("products");
let searchBox = document.getElementById("search");
let categoryBox = document.getElementById("category");
let lowBtn = document.getElementById("lowHigh");
let highBtn = document.getElementById("highLow");
let loader = document.getElementById("loader");

let cartDiv = document.getElementById("cart");
let totalDiv = document.getElementById("total");
let cartCount = document.getElementById("cartCount");

let cartBtn = document.getElementById("cartBtn");
let cartDropdown = document.getElementById("cartDropdown");

let products = [];
let filtered = [];
let cart = [];

cartBtn.onclick = function () {
  if (cartDropdown.style.display === "block") {
    cartDropdown.style.display = "none";
  } else {
    cartDropdown.style.display = "block";
  }
};

// fetch products
loader.innerText = "Loading...";

fetch("https://fakestoreapi.com/products")
  .then(function (res) {
    return res.json();
  })
  .then(function (data) {
    loader.innerText = "";
    products = data;
    filtered = data;
    showProducts(data);
  })
  .catch(function () {
    loader.innerText = "Error loading products";
  });


// display products
function showProducts(list) {
  productsDiv.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    let p = list[i];

    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML =
      "<img src='" + p.image + "'>" +
      "<h4>" + p.title.slice(0, 40) + "</h4>" +
      "<p>$" + p.price + "</p>" +
      "<p>" + p.category + "</p>" +
      "<p>⭐ " + p.rating.rate + "</p>" +
      "<button>Add to cart🛒</button>";

    let btn = div.querySelector("button");

    btn.onclick = function () {
      addToCart(p);
    };

    productsDiv.appendChild(div);
  }
}


// search + filter
searchBox.oninput = function () {
  applyFilter();
};

categoryBox.onchange = function () {
  applyFilter();
};

function applyFilter() {
  let text = searchBox.value.toLowerCase();
  let cat = categoryBox.value;

  let temp = [];

  for (let i = 0; i < products.length; i++) {
    let p = products[i];

    let matchText =
      p.title.toLowerCase().includes(text) ||
      p.category.toLowerCase().includes(text);

    let matchCat = cat === "all" || p.category === cat;

    if (matchText && matchCat) {
      temp.push(p);
    }
  }

  filtered = temp;
  showProducts(filtered);
}


// sorting
lowBtn.onclick = function () {
  let arr = [...filtered];

  arr.sort(function (a, b) {
    return a.price - b.price;
  });

  showProducts(arr);
};

highBtn.onclick = function () {
  let arr = [...filtered];

  arr.sort(function (a, b) {
    return b.price - a.price;
  });

  showProducts(arr);
};


// add to cart
function addToCart(p) {
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === p.id) {
      cart[i].qty++;
      found = true;
      break;
    }
  }

  if (!found) {
    cart.push({
      id: p.id,
      title: p.title,
      price: p.price,
      qty: 1
    });
  }

  updateCart();
}


// remove from cart
function removeFromCart(id) {
  let temp = [];

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id !== id) {
      temp.push(cart[i]);
    }
  }

  cart = temp;
  updateCart();
}


// render cart
function updateCart() {
  cartDiv.innerHTML = "";

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Cart empty</p>";
  }

  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];

    let div = document.createElement("div");

    div.innerHTML =
      "<p>" + item.title.slice(0, 20) + "</p>" +
      "<p>$" + item.price + " x " + item.qty + "</p>" +"<button>🗑️Remove</button>";

    let btn = div.querySelector("button");

    btn.onclick = function () {
      removeFromCart(item.id);
    };

    cartDiv.appendChild(div);
  }


  // cart count
  let count = cart.reduce(function(sum, item){
  return sum + item.qty;
}, 0);

cartCount.innerText = count;


  // total using reduce
  let total = cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  totalDiv.innerText = "Total: $" + total.toFixed(2);
}

