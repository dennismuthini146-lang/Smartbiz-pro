// SmartBiz Pro - Cloud - Only stores Name, Shop, Email, Stats. NEVER password.
const firebaseConfig = {
  apiKey: "AIzaSyDPRIDz-UT4jMnuu0Q8UVqdqv04tthkbiQ",
  authDomain: "smartbiz-pro-2952a.firebaseapp.com",
  databaseURL: "https://smartbiz-pro-2952a-default-rtdb.firebaseio.com",
  projectId: "smartbiz-pro-2952a",
  storageBucket: "smartbiz-pro-2952a.firebasestorage.app",
  messagingSenderId: "406057422035",
  appId: "1:406057422035:web:86e70448f77a38255bd826"
};
let cloudDB = null;
try {
  if (firebaseConfig.apiKey !== "PASTE_YOUR_APIKEY_HERE") {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    cloudDB = firebase.database();
  }
} catch(e) { cloudDB = null; }

function syncUserToCloud(){
  try{
    if(!cloudDB) return;
    let email = localStorage.getItem("smartbiz_user_email");
    if(!email) return;
    let key = email.replace(/[^a-z0-9]/gi,"_");
    let prods = [];
    let sales = [];
    try{ prods = getProducts(); }catch(e){}
    try{ sales = getSales(); }catch(e){}
    let total = sales.reduce((a,s)=>a+Number(s.total||0),0);
    cloudDB.ref("smartbiz_users/"+key).set({
      name: localStorage.getItem("smartbiz_user")||"User",
      shop: localStorage.getItem("smartbiz_shop")||"My Shop",
      email: email,
      products: prods.length,
      salesCount: sales.length,
      totalSales: total,
      lastSeen: new Date().toLocaleString()
    });
  }catch(e){}
}
