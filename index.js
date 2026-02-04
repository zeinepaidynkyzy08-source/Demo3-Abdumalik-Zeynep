const name = document.querySelector("#name");
const title = document.querySelector("#title");
const add = document.querySelector("#add");
const blogs = document.querySelector(".blog1");
const clear = document.querySelector("#clear");
const burger = document.querySelector(".burger");
const burgerBtn = document.querySelector(".hamburger");
const burgerremove = document.querySelector(".burgerremove");
add.addEventListener("click", function () {
  const blog = document.createElement("div");
  blog.innerHTML = `<span>${name.value}</span>
          <p>${title.value}</p>
          <span>11.01.2024</span>
          <span class = "remove">X</span`;
  blog.classList.toggle("blog");
  let remove = blog.querySelector(".remove");
  remove.addEventListener("click", function () {
    blog.remove();
  });
  clear.addEventListener("click", function () {
    blog.remove();
  });
  blogs.appendChild(blog);
});
burgerBtn.addEventListener("click", function () {
  burger.classList.toggle("hidden");
});
burgerremove.addEventListener("click", function () {
  burger.classList.toggle("hidden");
});