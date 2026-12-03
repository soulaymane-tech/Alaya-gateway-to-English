
"use strict";

// ==========================================
// Alaya Gateway to English — script.js
// ==========================================

// رقم واتساب الخاص بالمركز
const WHATSAPP_NUMBER = "0620104508";

// العناصر الأساسية
const languageToggle = document.getElementById("languageToggle");
const languageLabel = document.getElementById("languageLabel");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const contactForm = document.getElementById("contactForm");
const whatsappFloat = document.getElementById("whatsappFloat");
const backToTop = document.getElementById("backToTop");
const currentYear = document.getElementById("currentYear");

// اللغة الحالية
let currentLanguage = "ar";

// ==========================================
// 1. تغيير اللغة العربية والإنجليزية
// ==========================================

function setLanguage(language) {
  currentLanguage = language;

  // تغيير اتجاه الصفحة ولغتها
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  // تغيير جميع النصوص التي تحتوي على data-ar و data-en
  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    const translation = element.getAttribute(`data-${language}`);

    if (translation !== null) {
      element.textContent = translation;
    }
  });

  // تغيير النصوص الافتراضية داخل حقول الإدخال
  document
    .querySelectorAll("[data-placeholder-ar][data-placeholder-en]")
    .forEach((element) => {
      element.placeholder =
        element.getAttribute(`data-placeholder-${language}`);
    });

  // زر تغيير اللغة
  if (languageLabel) {
    languageLabel.textContent = language === "ar" ? "EN" : "AR";
  }

  // إغلاق القائمة بعد تغيير اللغة
  closeMenu();
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const newLanguage = currentLanguage === "ar" ? "en" : "ar";
    setLanguage(newLanguage);
  });
}

// ==========================================
// 2. الوضع الليلي (Dark Mode)
// ==========================================

function updateThemeIcon() {
  if (!themeToggle) return;

  const icon = themeToggle.querySelector("i");
  const isDark = document.body.classList.contains("dark-theme");

  if (icon) {
    icon.classList.toggle("fa-moon", !isDark);
    icon.classList.toggle("fa-sun", isDark);
  }

  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    updateThemeIcon();
  });
}

// ==========================================
// 3. قائمة التنقل في الهاتف
// ==========================================

function closeMenu() {
  if (!navbar || !menuToggle) return;

  navbar.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");

  const icon = menuToggle.querySelector("i");

  if (icon) {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
}

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close menu" : "Open menu"
    );

    const icon = menuToggle.querySelector("i");

    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }
  });

  // إغلاق القائمة عند الضغط على أحد الروابط
  navbar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // إغلاق القائمة عند الانتقال إلى شاشة كبيرة
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      closeMenu();
    }
  });

  // إغلاق القائمة عند الضغط خارجها
  document.addEventListener("click", (event) => {
    if (
      navbar.classList.contains("open") &&
      !navbar.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

// ==========================================
// 4. إعداد رقم الهاتف وواتساب
// ==========================================

const formattedPhone = "+44 7946 572614";

// تحديث روابط الاتصال الظاهرة في الموقع
document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
  link.href = `tel:+${WHATSAPP_NUMBER}`;

  const textSpan = link.querySelector("span");

  if (textSpan) {
    textSpan.textContent = formattedPhone;
  } else {
    link.textContent = formattedPhone;
  }
});

// إنشاء رابط واتساب
const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}`;

if (whatsappFloat) {
  whatsappFloat.href = whatsappURL;
  whatsappFloat.target = "_blank";
  whatsappFloat.rel = "noopener noreferrer";
}

// ==========================================
// 5. إرسال نموذج التسجيل عبر واتساب
// ==========================================

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const studentName = document
      .getElementById("studentName")
      ?.value.trim();

    const studentPhone = document
      .getElementById("studentPhone")
      ?.value.trim();

    const courseChoice = document.getElementById("courseChoice");
    const studentMessage = document
      .getElementById("studentMessage")
      ?.value.trim();

    // التحقق من البيانات المطلوبة
    if (!studentName || !studentPhone || !courseChoice?.value) {
      alert(
        currentLanguage === "ar"
          ? "يرجى ملء جميع الحقول المطلوبة."
          : "Please complete all required fields."
      );
      return;
    }

    // الحصول على اسم الدورة باللغة الحالية
    const selectedOption =
      courseChoice.options[courseChoice.selectedIndex];

    const courseName =
      selectedOption.getAttribute(`data-${currentLanguage}`) ||
      selectedOption.textContent;

    // بناء رسالة التسجيل
    const message =
      currentLanguage === "ar"
        ? `السلام عليكم، أريد الاستفسار عن التسجيل في Alaya Gateway to English.\n\nالاسم الكامل: ${studentName}\nرقم الهاتف: ${studentPhone}\nالدورة المطلوبة: ${courseName}\nالرسالة: ${studentMessage || "لا توجد رسالة إضافية"}`
        : `Hello, I would like to inquire about enrollment at Alaya Gateway to English.\n\nFull name: ${studentName}\nPhone number: ${studentPhone}\nCourse of interest: ${courseName}\nMessage: ${studentMessage || "No additional message"}`;

    // فتح واتساب مع تعبئة الرسالة
    const encodedMessage = encodeURIComponent(message);
    const registrationURL =
      `${whatsappURL}?text=${encodedMessage}`;

    window.open(registrationURL, "_blank", "noopener,noreferrer");
  });
}

// ==========================================
// 6. زر العودة إلى أعلى الصفحة
// ==========================================

function updateBackToTop() {
  if (!backToTop) return;

  backToTop.classList.toggle("visible", window.scrollY > 350);
}

window.addEventListener("scroll", updateBackToTop, {
  passive: true
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ==========================================
// 7. تحديث السنة تلقائيًا
// ==========================================

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// ==========================================
// 8. تهيئة الموقع عند فتح الصفحة
// ==========================================

setLanguage("ar");
updateThemeIcon();
updateBackToTop();
