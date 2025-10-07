window.addEventListener("DOMContentLoaded", () => {
  const print_btn = document.querySelector(".news-detail-print-btn");
  print_btn.addEventListener("click", () => {
    window.print();
  });
});
