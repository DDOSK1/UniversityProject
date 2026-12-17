"use strict";

/* 1) قائمة الموبايل */
const menuBtn = document.querySelector("#menu-btn");
const nav = document.querySelector("#main-nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open"); 
  menuBtn.setAttribute("aria-expanded", String(isOpen)); 
});

/* 2) حاسبة الإنارة  */
const calcForm = document.querySelector("#calc-form");

if (calcForm !== null) {
  calcForm.addEventListener("submit", (event) => {
    event.preventDefault(); // منع إعادة تحميل الصفحة
    const area = Number(document.querySelector("#area").value);
    const lux = Number(document.querySelector("#room").value);
    const result = document.querySelector("#calc-result");

    if (area < 4 || area > 100) {
      result.textContent = "أدخل مساحة بين 4 و 100 متر مربع.";
      return;
    }
    const lumens = area * lux; // الضوء المطلوب
    const bulbs = Math.ceil(lumens / 1000); // مصباح 12W يعطي تقريباً 1000 lumen
    result.textContent = `تحتاج تقريباً ${bulbs} مصباح (${lumens} lumen).`;
  });
}

/* 3) التحقق من نموذج التواصل */
const contactForm = document.querySelector("#contact-form");

if (contactForm !== null) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    const name = document.querySelector("#name").value.trim(); // trim تحذف الفراغات
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
      status.textContent = "يرجى ملء جميع الحقول.";
      return;
    }
    // textContent يعرض النص كنص وليس ككود (حماية من XSS)
    status.textContent = `شكراً ${name}، تم التحقق من رسالتك (تجربة فقط، لم تُرسل).`;
    contactForm.reset();
  });
}
