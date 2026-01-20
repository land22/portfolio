const photo = document.getElementById("photoProfil");
photo.addEventListener("mouseover", function(){
	photo.style.transform = "scale(1.1)";
	photo.style.transition = "0.3s";
})
photo.addEventListener("mouseout", function(){
	photo.style.transform = "scale(1)";
})


const form = document.getElementById("contactForm");

const erreur = document.getElementById("erreur");

form.addEventListener("submit", function(e){
	e.preventDefault();
	const prenom = document.getElementById("prenom").value;
	const nom = document.getElementById("nom").value;

	if (prenom ==="" || nom ===""){
		erreur.textContent = "Veuillez remplir les champs";
		erreur.style.color = "red";
	} else {
	   erreur.textContent = "Message envoyé avec succès !!!";
		erreur.style.color = "green";	
	}
})