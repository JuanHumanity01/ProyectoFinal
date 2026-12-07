let header = document.querySelector("header");
let subir = document.querySelector(".subir");

window.onscroll = function() {
	if (document.documentElement.scrollTop > 20) {
		header.classList.add("sticky");
		subir.style.display = "block";
	} else {
		header.classList.remove("sticky");
		subir.style.display = "none";
	}
}
