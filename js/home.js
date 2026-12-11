// ===== الصفحة الرئيسية: عرض المنتجات + البحث + التصفية + الترتيب =====

let products = [];
const categories = ["smartphones", "laptops", "mobile-accessories"];

// جلب المنتجات من الـ API (من كل تصنيف)
async function loadProducts() {
  try {
    for (let i = 0; i < categories.length; i++) {
      const data = await getJSON(API + "/category/" + categories[i]);
      products = products.concat(data.products);
    }
    showCategoryCounts();
    filterProducts();
  } catch (error) {
    document.getElementById("message").textContent =
      "تعذر تحميل المنتجات، تأكد من الإنترنت وحدّث الصفحة.";
  }
}

// عرض المنتجات في الصفحة
function showProducts(list) {
  const box = document.getElementById("product-list");
  let html = "";

  list.forEach(function (p) {
    html += `
      <div class="card">
        <a href="product.html?id=${p.id}">
          <img src="${p.thumbnail}" alt="${p.title}" loading="lazy">
          <span class="tag">${categoryNames[p.category]}</span>
          <h3 dir="ltr">${p.title}</h3>
        </a>
        <p class="rating">التقييم: ${p.rating} / 5</p>
        <strong class="price">$${p.price}</strong>
        <button class="btn" onclick="addById(${p.id})">أضف إلى السلة</button>
      </div>`;
  });

  box.innerHTML = html;

  // رسالة لا توجد نتائج
  const message = document.getElementById("message");
  if (list.length === 0) {
    message.textContent = "لا توجد نتائج مطابقة لبحثك.";
  } else {
    message.textContent = "";
  }
  document.getElementById("count").textContent = "عدد المنتجات: " + list.length;
}

// إضافة للسلة من خلال رقم المنتج
function addById(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      addToCart(products[i]);
    }
  }
}

// البحث + التصفية + الترتيب مع بعض
function filterProducts() {
  const text = document.getElementById("search").value.trim().toLowerCase();
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;

  const list = products.filter(function (p) {
    const nameMatch = p.title.toLowerCase().includes(text);
    const categoryMatch = category === "all" || p.category === category;
    return nameMatch && categoryMatch;
  });

  if (sort === "low") {
    list.sort(function (a, b) { return a.price - b.price; });
  } else if (sort === "high") {
    list.sort(function (a, b) { return b.price - a.price; });
  } else if (sort === "rating") {
    list.sort(function (a, b) { return b.rating - a.rating; });
  }

  showProducts(list);
}

// عدد المنتجات في كل تصنيف (في بطاقات الأقسام)
function showCategoryCounts() {
  categories.forEach(function (c) {
    let n = 0;
    products.forEach(function (p) {
      if (p.category === c) {
        n++;
      }
    });
    document.getElementById("count-" + c).textContent = n + " منتج";
  });
}

// الضغط على بطاقة قسم
function chooseCategory(c) {
  document.getElementById("category").value = c;
  filterProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("search").addEventListener("input", filterProducts);
document.getElementById("category").addEventListener("change", filterProducts);
document.getElementById("sort").addEventListener("change", filterProducts);

loadProducts();
