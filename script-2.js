let users = JSON.parse(localStorage.getItem("users")) || []
let cart = JSON.parse(localStorage.getItem("cart")) || []

function register(e) {
  e.preventDefault()
  users.push({
    email: remail.value,
    password: rpassword.value
  })
  localStorage.setItem("users", JSON.stringify(users))
  location.href = "login.html"
}

function login(e) {
  e.preventDefault()
  let u = users.find(x => x.email === email.value && x.password === password.value)
  if (!u) return alert("Invalid credentials")
  localStorage.setItem("loggedIn", "true")
  location.href = "catalog.html"
}

function addToCart(name, price) {
  if (!localStorage.getItem("loggedIn")) return location.href = "login.html"
  let item = cart.find(i => i.name === name)
  if (item) item.qty++
  else cart.push({ name, price, qty: 1 })
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCount()
}

function updateCount() {
  let c = document.getElementById("count")
  if (c) c.innerText = cart.reduce((s,i)=>s+i.qty,0)
}

let list = document.getElementById("cartItems")
let total = document.getElementById("total")

if (list) {
  let sum = 0
  cart.forEach((i,idx)=>{
    sum += i.price * i.qty
    list.innerHTML += `
    <div class="card mb-2 p-2 d-flex flex-row justify-content-between align-items-center">
      <div>${i.name} (₹${i.price})</div>
      <div>
        <button class="btn btn-sm btn-secondary" onclick="changeQty(${idx},-1)">-</button>
        <span class="mx-2">${i.qty}</span>
        <button class="btn btn-sm btn-secondary" onclick="changeQty(${idx},1)">+</button>
        <button class="btn btn-sm btn-danger ms-2" onclick="removeItem(${idx})">X</button>
      </div>
    </div>`
  })
  total.innerText = sum
}

function changeQty(i,v) {
  cart[i].qty += v
  if (cart[i].qty <= 0) cart.splice(i,1)
  localStorage.setItem("cart", JSON.stringify(cart))
  location.reload()
}

function removeItem(i) {
  cart.splice(i,1)
  localStorage.setItem("cart", JSON.stringify(cart))
  location.reload()
}

updateCount()
