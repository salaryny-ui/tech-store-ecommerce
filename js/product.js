// ===== صفحة تفاصيل المنتج =====

// نقرأ رقم المنتج من الرابط: product.html?id=5
const id = Number(new URLSearchParams(location.search).get("id"));

// تغيير الصورة الكبيرة عند الضغط على صورة صغيرة
function changeImage(url) {
  document.getElementById("main-image").src = url;
}

let currentProduct = null;

async function showDetails() {
  const box = document.getElementById("details");

  try {
    const p = await getJSON(API + "/" + id);
    currentProduct = p;

    // الصور الصغيرة
    let thumbs = "";
    p.images.forEach(function (img) {
      thumbs += `<img src="${img}" alt="${p.title}" onclick="changeImage('${img}')">`;
    });

    box.innerHTML = `
      <div class="details">
        <div class="gallery">
          <img id="main-image" class="main-img" src="${p.images[0]}" alt="${p.title}">
          <div class="thumbs">${thumbs}</div>
        </div>
        <div class="info">
          <span class="tag">${categoryNames[p.category] || p.category}</span>
          <h1 dir="ltr">${p.title}</h1>
          <p class="rating">التقييم: ${p.rating} من 5</p>
          <h2 class="price">$${p.price}</h2>
          <p dir="ltr" class="desc">${p.description}</p>
          <ul class="specs">
            <li>الماركة: ${p.brand || "غير محدد"}</li>
            <li>المتوفر في المخزون: ${p.stock} قطعة</li>
          </ul>
          <div class="buy">
            <label>الكمية <input type="number" id="qty" value="1" min="1"></label>
            <button class="btn" onclick="addCurrent()">أضف إلى السلة</button>
          </div>
          <a href="index.html#products" class="back">← الرجوع للمنتجات</a>
        </div>
      </div>`;
  } catch (error) {
    box.innerHTML = `<p class="empty">تعذر عرض المنتج. <a href="index.html">ارجع للمنتجات</a></p>`;
  }
}

function addCurrent() {
  let qty = Number(document.getElementById("qty").value);
  if (!qty || qty < 1) {
    qty = 1;
  }
  addToCart(currentProduct, qty);
}

showDetails();
