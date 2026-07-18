let button = document.getElementById("contactBtn");
function showContact() {
    alert("Email me: benssonnjoroge@gmail.com or TELL: 0757776525 ");
}
button.onclick = showContact;
let title = document.getElementById("title");
title.style.color = "green";
title.style.fontSize = "60px";


let modeBtn = document.getElementById("modeBtn");
modeBtn.onclick = function () {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        modeBtn.innerHTML = "light Mode";
    } else {
        modeBtn.innerHTML = "Dark Mode";
    }
};
let galleryImages = document.querySelectorAll(".gallery img");

let lightbox = document.getElementById("lightbox");

let lightboxImg = document.getElementById("lightbox-img");

let caption = document.getElementById("caption");
galleryImages.forEach(function (image) {

    image.onclick = function () {
        caption.innerHTML = image.dataset.caption;

        lightbox.style.display = "flex";

        console.log(image.src);

        lightboxImg.src = image.src;


    };

});
lightbox.onclick = function () {

    lightbox.style.display = "none";

};

function changeBackground(color) {

    document.body.style.background = color;

}

changeBackground("beige");
function changeTitleColor(color) {

    let title = document.getElementById("title");

    title.style.color = color;

}
changeTitleColor("blue");
let searchInput = document.getElementById("searchInput");

let cards = document.querySelectorAll(".card");
searchInput.onkeyup = function () {

    let searchText = searchInput.value.toLowerCase();

    cards.forEach(function (card) {

        let text = card.innerText.toLowerCase();

        if (text.includes(searchText)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

};
let text = "Future Nurse & Web Developer!";
let index = 0;
let isTyping = true;

let typing = setInterval(function () {

    title.innerHTML = text.slice(0, index);

    index++;

    if (index > text.length) {

        clearInterval(typing);

    }

}, 70);