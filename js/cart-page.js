// ===== صفحة السلة =====

function showCart() {
  const box = document.getElementById("cart");

  // السلة فاضية
  if (cart.length === 0) {
    box.innerHTML = `
      <div class="empty">
        <h2>سلتك فارغة حاليًا</h2>
        <p>ما أضفت أي منتج للسلة بعد.</p>
        <a class="btn" href="index.html#products">تصفح المنتجات</a>
      </div>`;
    return;
  }

  let html = "";
  cart.forEach(function (i) {
    html += `
      <div class="item">
        <img src="${i.image}" alt="${i.title}">
        <div class="item-name">
          <h3 dir="ltr">${i.title}</h3>
          <p>السعر: $${i.price}</p>
        </div>
        <div class="qty">
          <button class="btn" onclick="minus(${i.id})">-</button>
          <span>${i.qty}</span>
          <button class="btn" onclick="plus(${i.id})">+</button>
        </div>
        <strong>$${(i.price * i.qty).toFixed(2)}</strong>
        <button class="btn danger" onclick="deleteItem(${i.id})">حذف</button>
      </div>`;
  });

  html += `
    <div class="summary">
      <p class="total">الإجمالي: <strong>$${getTotal().toFixed(2)}</strong></p>
      <button class="btn danger" onclick="emptyCart()">تفريغ السلة</button>
      <button class="btn" onclick="checkout()">إتمام الطلب</button>
    </div>`;

  box.innerHTML = html;
}

function plus(id) {
  changeQty(id, 1);
  showCart();
}

function minus(id) {
  changeQty(id, -1);
  showCart();
}

function deleteItem(id) {
  removeItem(id);
  showCart();
  showToast("تم حذف المنتج من السلة");
}

function emptyCart() {
  clearCart();
  showCart();
}

function checkout() {
  clearCart();
  showCart();
  showToast("تم استلام طلبك، شكرًا لك");
}

showCart();
