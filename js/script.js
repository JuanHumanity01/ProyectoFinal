let header = document.querySelector("header");
let nav = document.querySelector("nav");
let subir = document.querySelector(".subir");
let menuBtn = document.querySelector(".menu-btn");
let cerrarBtn = document.querySelector(".cerrar-btn");
let enlaces = document.querySelectorAll("nav a");

window.onscroll = function() {
	if (document.documentElement.scrollTop > 20) {
		header.classList.add("sticky");
		subir.style.display = "block";
	} else {
		header.classList.remove("sticky");
		subir.style.display = "none";
	}
}

menuBtn.onclick = function() {
	nav.classList.add("abierto");
}

cerrarBtn.onclick = function() {
	nav.classList.remove("abierto");
}

for (let i = 0; i < enlaces.length; i++) {
	enlaces[i].onclick = function() {
		nav.classList.remove("abierto");
	}
}
