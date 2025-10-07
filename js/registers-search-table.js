window.addEventListener("DOMContentLoaded", () => {
  const messenger_pagination = document.getElementById(
    "registers-table-search-number-pagination"
  );
  const messenger_pagination_btn =
    document.querySelectorAll(".pagination-btns");
  messenger_pagination.addEventListener("click", (event) => {
    const target = event.target;
    if (target && target.classList.contains("pagination-btns")) {
      messenger_pagination_btn.forEach((items, idx) => {
        if (target == items) {
          messenger_pagination_btn.forEach((items) => {
            items.classList.remove("register-table-pagenation-active");
          });
          messenger_pagination_btn[idx].classList.add(
            "register-table-pagenation-active"
          );
        }
      });
    }
  });
});
