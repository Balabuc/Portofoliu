// cache the DOM
var button = document.getElementById("button")
var nume = document.getElementById("nume")
var prenume = document.getElementById("prenume")
var an = document.getElementById("anNastere")

// Add event listener
button.addEventListener("click", altaviata)
an.addEventListener("mouseover",displayAge)

const d = new Date()
var year = d.getFullYear()

// Define function
function altaviata() {
	nume.innerHTML = "Software engineer"
	prenume.innerHTML = "Google"
	educatie.innerHTML = "educatie"
	an.innerHTML = year - an.innerHTML
	asteptari.innerHTML="<ul><li>astronomice</li><li>trigonometrice</li></ul>"
}

	body.style.backgroundSize = "cover"
body.style.backgroundRepeat = "no-repeat"
body.style.backgroundPosition = "center"
body.style.bckgroundAttacher = 