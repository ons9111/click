const resimler = document.querySelectorAll(".resim")
resimler.forEach(panel => {
    panel.addEventListener("click", function (){
        kaldir()
        panel.classList.add("active")
    })
}

)
function kaldir() {
    resimler.forEach(panel => {
        panel.classList.remove("active")
    })
}