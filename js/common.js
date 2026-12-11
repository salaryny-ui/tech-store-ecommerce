// ===== أشياء مشتركة بين كل الصفحات =====

// رابط الـ API (بيانات المنتجات وصورها)
const API = "https://dummyjson.com/products";

// أسماء التصنيفات بالعربي
const categoryNames = {
  "smartphones": "موبايلات",
  "laptops": "لابتوبات",
  "mobile-accessories": "إكسسوارات"
};

// السلة: نقرأها من LocalStorage، وإذا ما في شي نبدأ بسلة فاضية
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// حفظ السلة في LocalStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCount();
}

// تحديث الرقم اللي بجانب كلمة السلة
function updateCount() {
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    count = count + cart[i].qty;
  }
  document.getElementById("cart-count").textContent = count;
}

// إضافة منتج للسلة
function addToCart(product, qty) {
  if (qty === undefined) {
    qty = 1;
  }

  // نشوف إذا المنتج موجود من قبل
  let found = null;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      found = cart[i];
    }
  }

  if (found) {
    found.qty = found.qty + qty;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.thumbnail,
      qty: qty
    });
  }

  saveCart();
  showToast("تمت إضافة المنتج إلى السلة");
}

// زيادة أو تقليل الكمية (amount = 1 أو -1)
function changeQty(id, amount) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      if (cart[i].qty + amount >= 1) {
        cart[i].qty = cart[i].qty + amount;
      }
    }
  }
  saveCart();
}

// حذف منتج من السلة
function removeItem(id) {
  cart = cart.filter(function (item) {
    return item.id !== id;
  });
  saveCart();
}

// تفريغ السلة كلها
function clearCart() {
  cart = [];
  saveCart();
}

// حساب السعر الإجمالي
function getTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].qty;
  }
  return total;
}

// رسالة صغيرة تظهر وتختفي بعد ثانيتين
let toastTimer;
function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

// جلب بيانات من الـ API
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("فشل الطلب");
  }
  return response.json();
}

// قائمة الموبايل
document.getElementById("menu-btn").addEventListener("click", function () {
  document.getElementById("nav").classList.toggle("open");
});

updateCount();
