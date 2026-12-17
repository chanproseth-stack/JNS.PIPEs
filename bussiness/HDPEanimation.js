const button = document.getElementById("followme");
const loading = document.getElementById("pageloading");
const mainpage = document.getElementById("mainpage");

button.addEventListener("click", function () {
  loading.style.display = "none";
  mainpage.style.display = "block";
});

document.querySelectorAll(".dot").forEach((dot) => {
  dot.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});
