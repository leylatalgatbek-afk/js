const add = document.querySelector(".add");
const input = document.querySelector(".input");
const results = document.querySelector(".results");
add.addEventListener("click", function () {
  const box = document.createElement("div");
  box.innerHTML = `<div class='results-1'> <p>${input.value}</p>
        <button class="done">done</button></div>`;
  document.querySelector(".results").appendChild(box);
  input.value = "";
});
const done = document.querySelector(".done");

done.addEventListener("click", function () {
  document.querySelector("div").innerText;
});
