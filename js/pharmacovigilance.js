const videoWrapper = document.querySelector(".video-wrapper");
const iframe = videoWrapper.querySelector("iframe");

function resizeVideo() {
  const ratio = iframe.getAttribute("height") / iframe.getAttribute("width");
  const width = videoWrapper.offsetWidth;
  const height = width * ratio;

  iframe.style.width = width + "px";
  iframe.style.height = height + "px";
}

window.addEventListener("resize", resizeVideo);
resizeVideo();
