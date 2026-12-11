// Add the seller's Egyptian WhatsApp number in international digits, without "+".
const WHATSAPP_NUMBER = "201508148750";

const inquiryForm = document.querySelector("#inquiry-form");
const formNote = document.querySelector("#form-note");

document.querySelector("#year").textContent = new Date().getFullYear();

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!/^20\d{10}$/.test(WHATSAPP_NUMBER)) {
    formNote.textContent = "المتجر لسه في مرحلة التجهيز. أضف رقم واتساب البائع في app.js قبل استقبال الاستفسارات.";
    return;
  }

  const formData = new FormData(inquiryForm);
  const name = String(formData.get("name")).trim();
  const governorate = String(formData.get("governorate")).trim();
  const message = `مرحبًا، أنا ${name} من ${governorate}. مهتم/ة بعدة توفير الكهرباء. ممكن أعرف المواصفات والسعر والتوصيل؟`;
  const whatsappUrl = new URL(`https://wa.me/${WHATSAPP_NUMBER}`);
  whatsappUrl.searchParams.set("text", message);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
