// SmartBiz Pro - Each user has own data
let defaultProducts=[
{id:1,name:"Milk 500ml",category:"Dairy",price:65,quantity:50,barcode:"1001"},
{id:2,name:"Bread 400g",category:"Bakery",price:70,quantity:40,barcode:"1002"},
{id:3,name:"Sugar 1kg",category:"Groceries",price:180,quantity:30,barcode:"1003"},
{id:4,name:"Cooking Oil 1L",category:"Groceries",price:350,quantity:25,barcode:"1004"},
{id:5,name:"Rice 2kg",category:"Groceries",price:420,quantity:20,barcode:"1005"},
{id:6,name:"Soap Bar",category:"Household",price:120,quantity:60,barcode:"1006"}];
function userPrefix(){let e=localStorage.getItem("smartbiz_user_email")||"admin@smartbiz.com";return e.replace(/[^a-z0-9]/gi,"_");}
function pKey(){return "smartbiz_products_"+userPrefix();}
function sKey(){return "smartbiz_sales_"+userPrefix();}
function cKey(){return "smartbiz_customers_"+userPrefix();}
function getProducts(){let s=localStorage.getItem(pKey());if(s)return JSON.parse(s);let old=localStorage.getItem("smartbiz_products");if(old && userPrefix()==="admin_smartbiz_com"){localStorage.setItem(pKey(),old);return JSON.parse(old);}localStorage.setItem(pKey(),JSON.stringify(defaultProducts));return defaultProducts;}
function saveProducts(p){localStorage.setItem(pKey(),JSON.stringify(p));}
function getSales(){let s=localStorage.getItem(sKey());if(s)return JSON.parse(s);let old=localStorage.getItem("smartbiz_sales");if(old && userPrefix()==="admin_smartbiz_com"){localStorage.setItem(sKey(),old);return JSON.parse(old);}return [];}
function saveSale(sale){let s=getSales();s.push(sale);localStorage.setItem(sKey(),JSON.stringify(s));}
function getCustomers(){let s=localStorage.getItem(cKey());return s?JSON.parse(s):[];}
function saveCustomers(l){localStorage.setItem(cKey(),JSON.stringify(l));}
function formatKSh(n){return "KSh "+Number(n).toLocaleString();}
function checkLogin(){if(!localStorage.getItem("smartbiz_user")){window.location.href="../index.html";}}
function logout(){localStorage.removeItem("smartbiz_user");localStorage.removeItem("smartbiz_user_email");localStorage.removeItem("smartbiz_shop");window.location.href="../index.html";}
function renderProductsTable(){let tb=document.getElementById("productsTable");if(!tb)return;let ps=getProducts();let sr=document.getElementById("searchProduct");let q=sr?sr.value.toLowerCase():"";tb.innerHTML="";ps.filter(p=>p.name.toLowerCase().includes(q)).forEach(p=>{let tr=document.createElement("tr");tr.innerHTML="<td>"+p.name+"</td><td>"+p.category+"</td><td>"+formatKSh(p.price)+"</td><td>"+p.quantity+"</td><td>"+p.barcode+"</td><td><button class='btn btn-red' onclick='deleteProduct("+p.id+")'>Delete</button></td>";tb.appendChild(tr);});}
function deleteProduct(id){let ps=getProducts().filter(p=>p.id!==id);saveProducts(ps);renderProductsTable();updateDashboardStats();}
function updateDashboardStats(){let ps=getProducts();let ss=getSales();let total=ss.reduce((a,s)=>a+Number(s.total),0);let today=new Date().toDateString();let todayTotal=ss.filter(s=>new Date(s.date).toDateString()===today).reduce((a,s)=>a+Number(s.total),0);let e1=document.getElementById("statSales");let e2=document.getElementById("statToday");let e3=document.getElementById("statProducts");let e4=document.getElementById("statStock");if(e1)e1.textContent=formatKSh(total);if(e2)e2.textContent=formatKSh(todayTotal);if(e3)e3.textContent=ps.length;if(e4)e4.textContent=ps.reduce((a,p)=>a+Number(p.quantity),0);}
