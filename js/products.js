// SmartBiz Pro - Products & Sales Storage
let defaultProducts = [
  { id: 1, name: "Milk 500ml", category: "Dairy", price: 65, quantity: 50, barcode: "1001" },
  { id: 2, name: "Bread 400g", category: "Bakery", price: 70, quantity: 40, barcode: "1002" },
  { id: 3, name: "Sugar 1kg", category: "Groceries", price: 180, quantity: 30, barcode: "1003" },
  { id: 4, name: "Cooking Oil 1L", category: "Groceries", price: 350, quantity: 25, barcode: "1004" },
  { id: 5, name: "Rice 2kg", category: "Groceries", price: 420, quantity: 20, barcode: "1005" },
  { id: 6, name: "Soap Bar", category: "Household", price: 120, quantity: 60, barcode: "1006" }
];

function getProducts() {
  let saved = localStorage.getItem("smartbiz_products");
  if (saved) return JSON.parse(saved);
  localStorage.setItem("smartbiz_products", JSON.stringify(defaultProducts));
  return defaultProducts;
}

function saveProducts(products) {
  localStorage.setItem("smartbiz_products", JSON.stringify(products));
}

function getSales() {
  let saved = localStorage.getItem("smartbiz_sales");
  return saved ? JSON.parse(saved) : [];
}

function saveSale(sale) {
  let sales = getSales();
  sales.push(sale);
  localStorage.setItem("smartbiz_sales", JSON.stringify(sales));
}

function formatKSh(n) {
  return "KSh " + Number(n).toLocaleString();
}

function checkLogin() {
  if (!localStorage.getItem("smartbiz_user")) {
    window.location.href = "../index.html";
  }
}

function logout() {
  localStorage.removeItem("smartbiz_user");
  window.location.href = "../index.html";
}

function renderProductsTable() {
  let tbody = document.getElementById("productsTable");
  if (!tbody) return;
  let products = getProducts();
  let search = document.getElementById("searchProduct");
  let q = search ? search.value.toLowerCase() : "";
  tbody.innerHTML = "";
  products.filter(p => p.name.toLowerCase().includes(q)).forEach(p => {
    let tr = document.createElement("tr");
    tr.innerHTML = `<td>${p.name}</td><td>${p.category}</td><td>${formatKSh(p.price)}</td><td>${p.quantity}</td><td>${p.barcode}</td><td><button class="btn btn-red" onclick="deleteProduct(${p.id})">Delete</button></td>`;
    tbody.appendChild(tr);
  });
}

function deleteProduct(id) {
 
