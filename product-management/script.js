// ទិន្នន័យដើមក្នុង Array of Objects
let products = [
  { id: 1, name: "Coca Cola", price: 0.5, qty: 100, category: "Drink" },
  { id: 2, name: "Bread", price: 1.25, qty: 30, category: "Food" },
  { id: 3, name: "Mouse", price: 8, qty: 15, category: "Electronics" }
];

let editId = null; // null = កំពុងបន្ថែមថ្មី

const form = document.getElementById("productForm");
const idInput = document.getElementById("productId");
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const qtyInput = document.getElementById("productQty");
const categoryInput = document.getElementById("productCategory");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const productList = document.getElementById("productList");

const searchInput = document.getElementById("searchInput");
const formTitle = document.getElementById("formTitle");

const loginSection = document.getElementById("loginSection");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("loginError");
const appHeader = document.getElementById("appHeader");
const appMain = document.getElementById("appMain");
const logoutBtn = document.getElementById("logoutBtn");

function showApp() {
  loginSection.hidden = true;
  appHeader.hidden = false;
  appMain.hidden = false;
  loadProducts();
}

function showLogin() {
  loginSection.hidden = false;
  appHeader.hidden = true;
  appMain.hidden = true;
  loginError.textContent = "";
  loginForm.reset();
  usernameInput.focus();
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (usernameInput.value.trim() === "chiva" && passwordInput.value === "12345") {
    sessionStorage.setItem("isLoggedIn", "true");
    showApp();
  } else {
    loginError.textContent = "Invalid username or password.";
    passwordInput.select();
  }
});

logoutBtn.addEventListener("click", function () {
  sessionStorage.removeItem("isLoggedIn");
  showLogin();
});

// 1. Load: បង្ហាញទិន្នន័យពី Array ទៅតារាង
// 5. Search: បង្ហាញតែផលិតផលដែលត្រូវនឹងពាក្យស្វែងរក
function loadProducts() {
  const keyword = searchInput.value.trim().toLowerCase();
  const found = products.filter(function (p) {
    return (p.id + " " + p.name + " " + p.category).toLowerCase().includes(keyword);
  });

  productList.innerHTML = "";
  document.getElementById("count").textContent = found.length + " product(s) found";

  found.forEach(function (p) {
    const row = productList.insertRow();
    const labels = ["ID", "Name", "Price", "Qty", "Category"];
    [p.id, p.name, "$" + p.price.toFixed(2), p.qty, p.category].forEach(function (value, i) {
      const cell = row.insertCell();
      cell.textContent = value;
      cell.dataset.label = labels[i];
    });
    const actions = row.insertCell();
    actions.appendChild(makeButton("Edit", function () { editProduct(p.id); }));
    const del = makeButton("Delete", function () { deleteProduct(p.id); });
    del.className = "delete";
    actions.appendChild(del);
  });
}

function makeButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.onclick = onClick;
  return button;
}

// 2. Add និង 4. Update
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const product = {
    id: Number(idInput.value),
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    qty: Number(qtyInput.value),
    category: categoryInput.value
  };

  if (product.name === "") {
    alert("Please enter a product name.");
    return;
  }

  if (editId === null) {
    // ពិនិត្យ ID ស្ទួន
    if (products.some(function (p) { return p.id === product.id; })) {
      alert("Product ID already exists.");
      return;
    }
    products.push(product);
  } else {
    const index = products.findIndex(function (p) { return p.id === editId; });
    products[index] = product;
  }

  resetForm();
  loadProducts();
});

// 3. Edit: យកទិន្នន័យមកបង្ហាញក្នុង Form
function editProduct(id) {
  const p = products.find(function (item) { return item.id === id; });
  idInput.value = p.id;
  nameInput.value = p.name;
  priceInput.value = p.price;
  qtyInput.value = p.qty;
  categoryInput.value = p.category;

  editId = id;
  idInput.readOnly = true;
  submitBtn.textContent = "Update Product";
  formTitle.textContent = "Edit Product";
  form.scrollIntoView({ behavior: "smooth" });
  cancelBtn.hidden = false;
}

// 6. Delete
function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;
  products = products.filter(function (p) { return p.id !== id; });
  if (editId === id) resetForm();
  loadProducts();
}

function resetForm() {
  form.reset();
  editId = null;
  idInput.readOnly = false;
  submitBtn.textContent = "Add Product";
  formTitle.textContent = "New Product";
  cancelBtn.hidden = true;
}

cancelBtn.onclick = resetForm;
searchInput.addEventListener("input", loadProducts);
if (sessionStorage.getItem("isLoggedIn") === "true") {
  showApp();
} else {
  showLogin();
}
