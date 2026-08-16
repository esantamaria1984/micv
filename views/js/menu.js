document.addEventListener("DOMContentLoaded", function(){

	//Efecto de ocultamiento y deslizamiento submenú portfolio

	const portfolio = document.getElementById("portfolio");
	const submenu = document.getElementById("submenu");

	portfolio.addEventListener("click", function(e){
		if (e.target === portfolio) {
			submenu.classList.toggle("open");
		}
	});

	const hamburger=document.getElementById("hamburger");
	const menu=document.getElementById("mainMenu");

	hamburger.addEventListener("click",()=>{

	    menu.classList.toggle("open");

	    hamburger.innerHTML=
	        menu.classList.contains("open")
	        ? "✕"
	        : "☰";

	});

	//Habilitamos el funcionamiento del menú

	const containerWhoIAm = document.getElementById("containerWhoIAm");
	const buttonWhoIAm = document.getElementById("whoIAm");
	const containerMyCV = document.getElementById("containerMyCV");
	const buttonMyCV = document.getElementById("myCV");
	const containerPortfolioWeb = document.getElementById("containerPortfolioWeb");
	const buttonPortfolioWeb = document.getElementById("webDeveloper");

	buttonWhoIAm.addEventListener("click", function(){
		containerWhoIAm.classList.add("visible");
		containerMyCV.classList.remove("visible");
		containerPortfolioWeb.classList.remove("visible");
	});

	buttonMyCV.addEventListener("click", function(){
		containerWhoIAm.classList.remove("visible");
		containerMyCV.classList.add("visible");
		containerPortfolioWeb.classList.remove("visible");
	});

	buttonPortfolioWeb.addEventListener("click", function(){
		containerWhoIAm.classList.remove("visible");
		containerMyCV.classList.remove("visible");
		containerPortfolioWeb.classList.add("visible");
	});
});


