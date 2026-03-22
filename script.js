function nextPage(page){
    let pages = document.querySelectorAll(".page");
    pages.forEach(p => p.classList.remove("active"));

    let currentPage = document.getElementById("page" + page);
    currentPage.classList.add("active");

    let music = document.getElementById("music");

    if(page === 2){
        music.play();
    }

    if(page === 5){
        music.pause();
    }

    let button = currentPage.querySelector("button");
    if(button){
        button.disabled = true;
        button.style.opacity = "0.5";

        setTimeout(() => {
            button.disabled = false;
            button.style.opacity = "1";
        }, 10000);
    }
}

function showPopup(){
    document.getElementById("popup").style.display="block";
}

function closePopup(){
    document.getElementById("popup").style.display="none";
}