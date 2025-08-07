const btnone = document.querySelector(".btn_one");
const btntwo = document.querySelector(".btn_two");
const sidebar = document.querySelector(".sidebar_menu");

btnone.onclick = function () {
    sidebar.classList.add("active");
    btnone.style.display="none";
    btntwo.style.display = "block";
};

btntwo.onclick = function () {
    sidebar.classList.remove("active");
    btnone.style.display = "block";
    btntwo.style.display = "none";   // Hide close icon
};




