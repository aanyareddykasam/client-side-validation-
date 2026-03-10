let cart = JSON.parse(localStorage.getItem("cart")) || []
let user = JSON.parse(localStorage.getItem("user"))

// Add product to cart
function handleAddToCart(name, price) {
  if (!user) {
    alert("Login required to add products to cart")
    window.location.href = "login.html"
    return
  }

  // Check if item already exists, increment qty
  let existing = cart.find(item => item.name === name)
  if (existing) {
    existing.qty += 1
  } else {
    cart.push({name, price, qty: 1})
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  updateCount()
  alert(`${name} added to cart!`) // optional confirmation
}

// Update cart count in navbar
function updateCount() {
  const c = document.getElementById("cart-count")
  if (c) {
    let totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0)
    c.innerText = totalQty
  }
}

// Registration
function registerUser(e) {
  e.preventDefault()
  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const password = document.getElementById("password").value

  // Save user to localStorage
  const userData = {name, email, password, logged: false}
  localStorage.setItem("registeredUser", JSON.stringify(userData))

  alert("Registered successfully! Please login.")
  window.location.href = "login.html"
}

// Login
function login(e) {
  e.preventDefault()
  const email = document.getElementById("login-email").value
  const password = document.getElementById("login-password").value

  const storedUser = JSON.parse(localStorage.getItem("registeredUser"))
  if (!storedUser) {
    alert("No user found. Please register first.")
    return
  }

  if (email === storedUser.email && password === storedUser.password) {
    storedUser.logged = true
    localStorage.setItem("user", JSON.stringify(storedUser))
    window.location.href = "catalog.html"
  } else {
    alert("Invalid email or password.")
  }
}

// CART PAGE
const itemsContainer = document.getElementById("cart-items")
const totalEl = document.getElementById("total")

function updateCart() {
  if (!itemsContainer) return

  itemsContainer.innerHTML = ""
  let sum = 0

  cart.forEach((p, index) => {
    sum += p.price * p.qty
    let div = document.createElement("div")
    div.className = "cart-item"
    div.innerHTML = `
      <span>${p.name}</span>
      <span>₹${p.price}</span>
      <div class="cart-item-controls">
        <button onclick="decrement(${index})">-</button>
        <span>${p.qty}</span>
        <button onclick="increment(${index})">+</button>
        <button class="cart-item-remove" onclick="removeItem(${index})">Remove</button>
      </div>
    `
    itemsContainer.appendChild(div)
  })

  totalEl.innerText = sum
  updateCount()
}

function increment(index) {
  cart[index].qty += 1
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCart()
}

function decrement(index) {
  if (cart[index].qty > 1) {
    cart[index].qty -= 1
  } else {
    cart.splice(index, 1)
  }
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCart()
}

function removeItem(index) {
  cart.splice(index, 1)
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCart()
}

// Reset cart on manual refresh
window.addEventListener("load", () => {
  if (performance.getEntriesByType("navigation")[0].type === "reload") {
    cart = []
    localStorage.removeItem("cart")
    localStorage.removeItem("user")
    updateCount()
  } else {
    updateCount()
  }
})

updateCart()
document.addEventListener("click", e => {
  if (!e.target.closest(".add-to-cart")) return

  const btn = e.target.closest(".add-to-cart")
  const name = btn.dataset.name
  const price = Number(btn.dataset.price)

  handleAddToCart(name, price)
})
