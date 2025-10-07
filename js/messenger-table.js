window.addEventListener("DOMContentLoaded", () => {
  const messenger_pagination = document.getElementById("messenger-pagination");
  const messenger_pagination_btn = document.querySelectorAll(
    ".messenger-pagination-btn"
  );
  messenger_pagination.addEventListener("click", (event) => {
    const target = event.target;
    if (target && target.classList.contains("messenger-pagination-btn")) {
      messenger_pagination_btn.forEach((items, idx) => {
        if (target == items) {
          messenger_pagination_btn.forEach((items) => {
            items.classList.remove("table-pagination-active-style");
          });
          messenger_pagination_btn[idx].classList.add(
            "table-pagination-active-style"
          );
        }
      });
    }
  });
  false;
});
