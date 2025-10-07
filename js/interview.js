window.addEventListener("DOMContentLoaded", () => {
  const interview_radio_fist = document.querySelector(
    ".interview-radio:first-child"
  );
  const interview_radio_last = document.querySelector(
    ".interview-radio:last-child"
  );
  const radio_first_tab_content = document.querySelector(
    ".radio-first-tab-content"
  );
  const radio_last_tab_content = document.querySelector(
    ".radio-last-tab-content"
  );
  interview_radio_fist.addEventListener("click", () => {
    radio_first_tab_content.classList.add("radio-content-active");
    radio_last_tab_content.classList.remove("radio-content-active");
  });
  interview_radio_last.addEventListener("click", () => {
    radio_first_tab_content.classList.remove("radio-content-active");
    radio_last_tab_content.classList.add("radio-content-active");
  });
});
