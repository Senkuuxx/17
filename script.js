document.addEventListener("DOMContentLoaded", () => {
  const textInput = document.getElementById("textInput");
  const actionBtn = document.getElementById("actionBtn");

  if (textInput && actionBtn) {
    actionBtn.textContent = textInput.value;
  }

  const mainImage = document.getElementById("mainImage");

  if (mainImage) {
    mainImage.src = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80";
  }

  const projectLink = document.getElementById("projectLink");
  const previewImg = document.getElementById("previewImg");

  if (projectLink) {
    projectLink.href = "https://unsplash.com/t/nature";
  }

  if (previewImg) {
    previewImg.setAttribute("alt", "Пейзаж природи з інтернету");
  }

  const firstItem = document.querySelector("#itemsList li");

  if (firstItem) {
    firstItem.textContent = "Оновлений перший елемент";
  }
});