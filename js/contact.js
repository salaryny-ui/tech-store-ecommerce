// ===== نموذج التواصل + التحقق من البيانات =====

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("msg").value.trim();

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const msgError = document.getElementById("msg-error");

  // نمسح الأخطاء القديمة
  nameError.textContent = "";
  emailError.textContent = "";
  msgError.textContent = "";

  let ok = true;

  if (name.length < 3) {
    nameError.textContent = "الاسم لازم يكون 3 أحرف على الأقل";
    ok = false;
  }

  // شكل الإيميل: شي@شي.شي
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    emailError.textContent = "اكتب بريد إلكتروني صحيح";
    ok = false;
  }

  if (msg.length < 10) {
    msgError.textContent = "الرسالة قصيرة، اكتب 10 أحرف على الأقل";
    ok = false;
  }

  if (ok) {
    form.reset();
    showToast("تم إرسال رسالتك، سنرد عليك قريبًا");
  }
});
