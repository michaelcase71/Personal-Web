const switcher = document.getElementById("langSwitch");
let currentLang = "en";

// Saat pertama kali load → sembunyikan ID, tampilkan EN
document
  .querySelectorAll(".lang-id")
  .forEach((el) => el.classList.add("d-none"));
document
  .querySelectorAll(".lang-en")
  .forEach((el) => el.classList.remove("d-none"));
switcher.classList.remove("id");
switcher.classList.add("en");

switcher.addEventListener("click", () => {
  if (currentLang === "en") {
    // Switch ke Bahasa Indonesia
    document
      .querySelectorAll(".lang-en")
      .forEach((el) => el.classList.add("d-none"));
    document
      .querySelectorAll(".lang-id")
      .forEach((el) => el.classList.remove("d-none"));
    currentLang = "id";
    switcher.classList.remove("en");
    switcher.classList.add("id");
  } else {
    // Switch ke Bahasa Inggris
    document
      .querySelectorAll(".lang-id")
      .forEach((el) => el.classList.add("d-none"));
    document
      .querySelectorAll(".lang-en")
      .forEach((el) => el.classList.remove("d-none"));
    currentLang = "en";
    switcher.classList.remove("id");
    switcher.classList.add("en");
  }
});
