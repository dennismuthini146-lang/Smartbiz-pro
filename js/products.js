// SmartBiz Pro - Products & Data - PER USER - Each user sees only their own shop
function getUserSuffix(){
  var email = "";
  try{ email = localStorage.getItem("smartbiz_user_email") || ""; }catch(e){}
  if(!email) return "guest";
  return email.replace(/[^a-z0-9]/gi,"_").toLowerCase();
}
function productsKey(){ return "smartbiz_products_" + getUserSuffix(); }
function salesKey(){ return "smartbiz_sales_" + getUserSuffix(); }
function customersKey(){ return "smartbiz_customers_" + getUserSuffix(); }

function getDemoProducts(){
  return [
    {id:"1", name:"【entity-Coca-Cola¦canonical_name=Coca-Cola】 500ml", category:"Drinks", price:80, quantity:60, barcode:"6001"},
    {id:"2", name:"Bread 400g", category:"Bakery", price:60, quantity:40, barcode:"6002"},
    {id:"3", name:"Milk 500ml", category:"Dairy", price:70, quantity:50, barcode:"6003"},
    {id:"4", name:"Sugar 1kg", category:"Groceries", price:160, quantity:30, barcode:"6004"},
    {id:"5", name:"Rice 2kg", category:"Groceries", price:320, quantity:25, barcode:"6005"},
    {id:"6", name:"Cooking Oil 1L", category:"Groceries", price:280, quantity:20, barcode:"6006"}
  ];
}

function getProducts(){
  try{
    var raw = localStorage.getItem(productsKey());
    if(raw !== null){ return JSON.parse(raw); }
    var email = (localStorage.getItem("smartbiz_user_email")||"").toLowerCase();
    var initial = [];
    if(email === "admin@smartbiz.com"){ initial = getDemoProducts(); }
    localStorage.setItem(productsKey(), JSON.stringify(initial));
    return initial;
  }catch(e){ return []; }
}
function saveProducts(list){
  localStorage.setItem(productsKey(), JSON.stringify(list||[]));
  try{ if(typeof syncUserToCloud==="function") syncUserToCloud(); }catch(e){}
}
function addProduct(p){
  var list = getProducts();
  p.id = Date.now().toString();
  list.push(p);
  saveProducts(list);
  return p;
}
function updateProduct(id, newData){
  var list = getProducts();
  for(var i=0;i<list.length;i++){ if(String(list[i].id)===String(id)){ list[i] = Object.assign({}, list[i], newData); } }
  saveProducts(list);
}
function deleteProduct(id){
  var list = getProducts().filter(function(p){ return String(p.id)!==String(id); });
  saveProducts(list);
}
function getSales(){
  try{ var raw = localStorage.getItem(salesKey()); if(raw===null) return []; return JSON.parse(raw); }catch(e){ return []; }
}
function saveSales(list){
  localStorage.setItem(salesKey(), JSON.stringify(list||[]));
  try{ if(typeof syncUserToCloud==="function") syncUserToCloud(); }catch(e){}
}
function addSale(sale){
  var list = getSales();
  sale.id = Date.now().toString();
  sale.date = new Date().toLocaleString();
  list.push(sale);
  saveSales(list);
  return sale;
}
function getCustomers(){
  try{ var raw = localStorage.getItem(customersKey()); if(raw===null) return []; return JSON.parse(raw); }catch(e){ return []; }
}
function saveCustomers(list){ localStorage.setItem(customersKey(), JSON.stringify(list||[])); }
function formatKSh(n){ return "KSh " + Number(n||0).toLocaleString(); }
