const restaurants=[
 {id:1,name:"Buffalo Burger",cuisine:"Burgers",rating:4.8,time:"25-35 min",fee:15,emoji:"🍔",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&auto=format&fit=crop&q=85",tag:"20% off your favorites"},
 {id:2,name:"Pizza Hut",cuisine:"Pizza",rating:4.7,time:"30-40 min",fee:20,emoji:"🍕",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop&q=85",tag:"Free delivery"},
 {id:3,name:"Mori Sushi",cuisine:"Sushi",rating:4.9,time:"35-45 min",fee:25,emoji:"🍣",image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900&auto=format&fit=crop&q=85",tag:"Top rated"},
 {id:4,name:"Healthy Bowl",cuisine:"Healthy",rating:4.6,time:"20-30 min",fee:10,emoji:"🥗",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=85",tag:"Fresh choice"},
 {id:5,name:"Chicken House",cuisine:"Chicken",rating:4.5,time:"25-35 min",fee:12,emoji:"🍗",image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=900&auto=format&fit=crop&q=85",tag:"Student deal"},
 {id:6,name:"Sweet Corner",cuisine:"Desserts",rating:4.7,time:"20-30 min",fee:10,emoji:"🍰",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&auto=format&fit=crop&q=85",tag:"Sweet treats"},
 {id:7,name:"Daily Coffee",cuisine:"Coffee",rating:4.4,time:"15-25 min",fee:8,emoji:"☕",image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&auto=format&fit=crop&q=85",tag:"Coffee break"}
];
const restaurantMenus={
  1:[
    {name:"Classic Burger",desc:"Beef patty, lettuce and sauce",price:120,emoji:"🍔",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&auto=format&fit=crop&q=85"},
    {name:"Cheese Burger",desc:"Beef, cheddar cheese and pickles",price:135,emoji:"🍔",image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700&auto=format&fit=crop&q=85"},
    {name:"French Fries",desc:"Crispy golden potatoes",price:45,emoji:"🍟",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700&auto=format&fit=crop&q=85"}
  ],
  2:[
    {name:"Margherita Pizza",desc:"Tomato sauce, mozzarella and basil",price:150,emoji:"🍕",image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700&auto=format&fit=crop&q=85"},
    {name:"Pepperoni Pizza",desc:"Mozzarella cheese and pepperoni",price:185,emoji:"🍕",image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?w=700&auto=format&fit=crop&q=85"},
    {name:"Garlic Bread",desc:"Toasted bread with garlic butter",price:55,emoji:"🥖",image:"https://images.unsplash.com/photo-1619531040576-f94167406615?w=700&auto=format&fit=crop&q=85"}
  ],
  3:[
    {name:"Salmon Sushi Roll",desc:"Salmon, rice and fresh avocado",price:190,emoji:"🍣",image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700&auto=format&fit=crop&q=85"},
    {name:"California Roll",desc:"Crab, cucumber and avocado",price:155,emoji:"🍱",image:"https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=700&auto=format&fit=crop&q=85"},
    {name:"Sashimi Set",desc:"Fresh sliced salmon",price:220,emoji:"🐟",image:"https://images.unsplash.com/photo-1534482421-64566f976cfa?w=700&auto=format&fit=crop&q=85"}
  ],
  4:[
    {name:"Chicken Power Bowl",desc:"Grilled chicken, quinoa and greens",price:145,emoji:"🥗",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&auto=format&fit=crop&q=85"},
    {name:"Avocado Salad",desc:"Avocado, tomato and fresh greens",price:115,emoji:"🥑",image:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop&q=85"},
    {name:"Fresh Fruit Bowl",desc:"Seasonal fresh fruit",price:85,emoji:"🍓",image:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&auto=format&fit=crop&q=85"}
  ],
  5:[
    {name:"Crispy Chicken",desc:"Crispy fried chicken pieces",price:130,emoji:"🍗",image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700&auto=format&fit=crop&q=85"},
    {name:"Chicken Sandwich",desc:"Chicken fillet with lettuce and sauce",price:105,emoji:"🥪",image:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700&auto=format&fit=crop&q=85"},
    {name:"Chicken Strips",desc:"Golden chicken strips with dip",price:115,emoji:"🍗",image:"https://images.unsplash.com/photo-1562967914-608f82629710?w=700&auto=format&fit=crop&q=85"}
  ],
  6:[
    {name:"Chocolate Cake",desc:"Rich chocolate cake slice",price:65,emoji:"🍰",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&auto=format&fit=crop&q=85"},
    {name:"Cheesecake",desc:"Creamy classic cheesecake",price:75,emoji:"🍰",image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700&auto=format&fit=crop&q=85"},
    {name:"Chocolate Donut",desc:"Soft donut with chocolate glaze",price:40,emoji:"🍩",image:"https://images.unsplash.com/photo-1551024506-0bcf8f9f1c3b?w=700&auto=format&fit=crop&q=85"}
  ],
  7:[
    {name:"Cappuccino",desc:"Espresso with steamed milk foam",price:65,emoji:"☕",image:"https://images.unsplash.com/photo-1534778101976-628ae4b946fe?w=700&auto=format&fit=crop&q=85"},
    {name:"Iced Latte",desc:"Chilled espresso and milk",price:75,emoji:"🧋",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&auto=format&fit=crop&q=85"},
    {name:"Chocolate Muffin",desc:"Freshly baked chocolate muffin",price:50,emoji:"🧁",image:"https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=700&auto=format&fit=crop&q=85"}
  ]
};
let currentMenu=[];
let cart=JSON.parse(localStorage.getItem("talabatCart")||"[]");
let favorites=JSON.parse(localStorage.getItem("talabatFav")||"[]");
let orders=JSON.parse(localStorage.getItem("talabatOrders")||"[]");
let addresses=JSON.parse(localStorage.getItem("talabatAddresses")||'["AUC New Cairo campus"]');
let selectedRestaurant=restaurants[0], discountRate=0, tracking=0, customBase=120;
function save(){localStorage.setItem("talabatCart",JSON.stringify(cart));localStorage.setItem("talabatFav",JSON.stringify(favorites));localStorage.setItem("talabatOrders",JSON.stringify(orders));localStorage.setItem("talabatAddresses",JSON.stringify(addresses));updateBag()}
function showPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));document.getElementById(id).classList.add("active");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===id));if(id==="cart")renderCart();if(id==="search")renderSearch();if(id==="favorites")renderFavorites();if(id==="orders")renderOrders();if(id==="profile")renderAddresses();if(id==="checkout")renderCheckout();window.scrollTo(0,0)}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
function restaurantCard(r){return `<article class="restaurant-card"><div class="restaurant-photo"><img src="${r.image}" alt="${r.cuisine} food" onerror="this.style.display='none';this.parentElement.classList.add('photo-fallback')"><span class="photo-emoji">${r.emoji}</span><button class="heart" onclick="toggleFavorite(${r.id})">${favorites.includes(r.id)?"♥":"♡"}</button></div><div class="restaurant-info"><h3>${r.name}</h3><p>⭐ ${r.rating} &nbsp; · &nbsp; ${r.time}</p><p>${r.cuisine} · Delivery ${r.fee} EGP</p><button onclick="openMenu(${r.id})">View menu</button></div></article>`}
function renderRestaurants(){document.getElementById("restaurantGrid").innerHTML=restaurants.slice(0,6).map(restaurantCard).join("")}
function renderSearch(){let term=(document.getElementById("restaurantSearch")?.value||"").toLowerCase(),cuisine=document.getElementById("cuisineFilter")?.value||"All",fee=document.getElementById("maxFee")?.value||"";let error=document.getElementById("filterError");if(fee!==""&&(!Number.isFinite(Number(fee))||Number(fee)<0)){error.textContent="Please enter a valid positive amount";document.getElementById("searchGrid").innerHTML="";return}else error.textContent="";let list=restaurants.filter(r=>(r.name.toLowerCase().includes(term))&&(cuisine==="All"||r.cuisine===cuisine)&&(fee===""||r.fee<=Number(fee)));document.getElementById("searchGrid").innerHTML=list.map(restaurantCard).join("");document.getElementById("noResults").textContent=list.length?"":"No restaurants match your filters"}
document.getElementById("filterBtn").addEventListener("click",renderSearch);["restaurantSearch","cuisineFilter","maxFee"].forEach(id=>document.getElementById(id).addEventListener("input",renderSearch));
function searchFromHome(){document.getElementById("restaurantSearch").value=document.getElementById("homeSearch").value;showPage("search");renderSearch()}
document.querySelectorAll(".cuisine").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".cuisine").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");document.getElementById("cuisineFilter").value=b.dataset.cuisine;showPage("search");renderSearch()}));
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];save();renderRestaurants();renderSearch();renderFavorites()}
function renderFavorites(){let list=restaurants.filter(r=>favorites.includes(r.id));document.getElementById("favoriteGrid").innerHTML=list.length?list.map(restaurantCard).join(""):"<p class='muted'>You have no favorite restaurants yet.</p>"}
function openMenu(id){
 selectedRestaurant=restaurants.find(r=>r.id===id);
 currentMenu=restaurantMenus[id]||[];
 document.getElementById("menuTitle").textContent=selectedRestaurant.name+" menu";
 document.getElementById("menuItems").innerHTML=currentMenu.map((m,i)=>`<div class="menu-item"><div class="menu-photo"><img src="${m.image}" alt="${m.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="menu-fallback">${m.emoji}</span></div><h3>${m.name}</h3><p class="muted">${m.desc}</p><b>${m.price} EGP</b><br><button class="primary" onclick="addToCart(${i})">Add to bag</button><button class="secondary" onclick="startCustomize(${i})">Customize</button></div>`).join("");
 showPage("menu")
}
function addToCart(i,extras=[]){let m=currentMenu[i];cart.push({name:m.name,price:m.price+extras.reduce((s,x)=>s+x.price,0),qty:1,extras:extras.map(x=>x.name).join(", ")});save();alert(m.name+" added to your bag!")}
function startCustomize(i){customBase=currentMenu[i].price;document.getElementById("customMealName").textContent=currentMenu[i].name;document.querySelectorAll(".extra").forEach(x=>x.checked=false);document.getElementById("removeOnion").checked=false;document.getElementById("customPrice").textContent=customBase+" EGP";showPage("customize");document.getElementById("saveCustomization").onclick=()=>{let extras=[...document.querySelectorAll(".extra:checked")].map(x=>({name:x.value,price:Number(x.dataset.price)}));addToCart(i,extras);showPage("cart")}}
document.querySelectorAll(".extra").forEach(x=>x.addEventListener("change",()=>{let total=customBase;document.querySelectorAll(".extra:checked").forEach(e=>total+=Number(e.dataset.price));document.getElementById("customPrice").textContent=total+" EGP"}));
function renderCart(){let box=document.getElementById("cartItems");box.innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-line"><b>${x.name}</b><p class="muted">${x.extras||""}</p><button onclick="changeQty(${i},-1)">−</button> ${x.qty} <button onclick="changeQty(${i},1)">+</button><b class="right">${x.price*x.qty} EGP</b><button onclick="removeItem(${i})">Remove</button><hr></div>`).join(""):"<p>Your bag is empty.</p>";let sub=cart.reduce((s,x)=>s+x.price*x.qty,0),off=Math.round(sub*discountRate);document.getElementById("subtotal").textContent=sub+" EGP";document.getElementById("discount").textContent=off+" EGP";document.getElementById("total").textContent=(sub-off)+" EGP";document.getElementById("checkoutTotal").textContent=(sub-off)+" EGP"}
function changeQty(i,n){cart[i].qty+=n;if(cart[i].qty<1)cart.splice(i,1);save();renderCart()}function removeItem(i){cart.splice(i,1);save();renderCart()}
document.getElementById("applyPromo").onclick=()=>{let code=document.getElementById("promoCode").value.trim().toUpperCase(),msg=document.getElementById("promoMessage");if(!code){msg.textContent="Please enter a promo code";discountRate=0}else if(code==="HELLO20"||code==="STUDENT10"){discountRate=code==="HELLO20"?.2:.1;msg.textContent="Promo code applied successfully"}else{discountRate=0;msg.textContent="Invalid or expired promo code"}renderCart()};
function updateBag(){document.getElementById("bagCount").textContent=cart.reduce((s,x)=>s+x.qty,0)}
function renderOrders(){document.getElementById("orderHistory").innerHTML=orders.length?orders.map((o,i)=>`<div><b>Order #${o.id}</b><p>${o.items} · ${o.total} EGP</p><button class="secondary" onclick="reorder(${i})">Reorder</button><hr></div>`).join(""):"<p>No previous orders yet. Your completed orders will appear here.</p>"}
function reorder(i){let old=orders[i];if(old.itemsData){cart=old.itemsData.map(x=>({...x}));save();showPage("cart")}else alert("Some items are no longer available.")}
function renderCheckout(){document.getElementById("checkoutAddress").innerHTML=addresses.map(a=>`<option>${a}</option>`).join("");renderCart()}
document.getElementById("deliveryType").onchange=()=>document.getElementById("scheduleFields").classList.toggle("hidden",document.getElementById("deliveryType").value!=="schedule");
document.getElementById("payButton").onclick=()=>{let card=document.getElementById("cardNumber").value.replaceAll(" ",""),name=document.getElementById("cardName").value.trim();if(!cart.length){document.getElementById("paymentMessage").textContent="Your bag is empty.";return}if(card.length<12||!/^\d+$/.test(card)||!name){document.getElementById("paymentMessage").textContent="Please enter valid payment information.";return}if(document.getElementById("deliveryType").value==="schedule"){let d=document.getElementById("scheduleDate").value,t=document.getElementById("scheduleTime").value;if(!d||!t||new Date(d+"T"+t)<=new Date()){document.getElementById("paymentMessage").textContent="Please choose a future delivery time.";return}}let total=Number(document.getElementById("total").textContent.split(" ")[0]);orders.unshift({id:Date.now().toString().slice(-6),items:cart.map(x=>x.name+" x"+x.qty).join(", "),itemsData:cart.map(x=>({...x})),total});cart=[];discountRate=0;save();document.getElementById("paymentMessage").textContent="Payment successful! Your order has been confirmed. (Demo)";renderOrders();showPage("orders");alert("Order placed successfully!")};
function renderAddresses(){document.getElementById("addressList").innerHTML=addresses.map((a,i)=>`<p>📍 ${a} <button onclick="deleteAddress(${i})">Delete</button></p>`).join("");document.getElementById("checkoutAddress").innerHTML=addresses.map(a=>`<option>${a}</option>`).join("")}
document.getElementById("addAddress").onclick=()=>{let v=document.getElementById("newAddress").value.trim();if(v){addresses.push(v);document.getElementById("newAddress").value="";save();renderAddresses()}};function deleteAddress(i){addresses.splice(i,1);save();renderAddresses()}
function advanceTracking(){tracking=Math.min(tracking+1,3);let labels=["Confirmed","Preparing","Picked up","Delivered"];document.getElementById("trackingSteps").innerHTML=labels.map((x,i)=>`<span>${i<=tracking?"✓":"○"} ${x}</span>`).join("");document.getElementById("trackMessage").textContent="Your order is "+labels[tracking].toLowerCase()+".";document.getElementById("notificationList").innerHTML+=`<p>🔔 Your order is now ${labels[tracking]}.</p>`}
function updateComplaint(){let s=document.getElementById("complaintStatus").value;document.getElementById("complaintMessage").textContent="Complaint status updated to "+s+".";if(s==="Resolved")document.getElementById("notificationList").innerHTML+="<p>🔔 Your complaint has been resolved.</p>"}
function processRefund(){let s=document.getElementById("refundDecision").value;document.getElementById("refundMessage").textContent=s==="Approved"?"Refund approved. Customer notified. (Demo – no money transferred)":s==="Rejected"?"Refund rejected. Customer notified.":"Refund request saved as pending."}
function saveSchedule(){let d=document.getElementById("standaloneDate").value,t=document.getElementById("standaloneTime").value;if(!d||!t||new Date(d+"T"+t)<=new Date())document.getElementById("scheduleMessage").textContent="Please select a future date and time.";else document.getElementById("scheduleMessage").textContent="Your delivery has been scheduled. Confirmation notification sent."}
function submitReview(){if(!orders.length){document.getElementById("reviewMessage").textContent="Only customers with completed orders can submit a review.";return}let r=document.getElementById("reviewRestaurant").value,stars=document.getElementById("rating").value,txt=document.getElementById("reviewText").value.trim();if(!txt){document.getElementById("reviewMessage").textContent="Please write a review.";return}document.getElementById("reviewMessage").textContent="Thank you! Your review has been submitted.";document.getElementById("reviewList").innerHTML+=`<p>${r} · ${"★".repeat(stars)}<br>${txt}</p>`}
document.getElementById("promoNotifications").onchange=e=>document.getElementById("notificationList").innerHTML=e.target.checked?"<p>🎉 Promotional notifications enabled.</p>":"<p>Promotional notifications disabled.</p>";
async function loadFoodAPI(){let status=document.getElementById("apiStatus");try{let response=await fetch("https://dummyjson.com/recipes?limit=4");if(!response.ok)throw new Error("API unavailable");let data=await response.json();status.innerHTML="Live API connected: loaded "+data.recipes.length+" food ideas from DummyJSON. <span class='api-food'>"+data.recipes.map(x=>x.name).join(" · ")+"</span>"}catch(e){status.textContent="Live food API could not load right now. The demo restaurants are still available."}}
document.getElementById("currentYear").textContent=new Date().getFullYear();
renderRestaurants();renderCart();updateBag();loadFoodAPI();