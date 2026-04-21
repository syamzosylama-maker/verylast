let equipe = null;
let progression = 0;
let parcours = [];
let questionsDB = null;

async function connecter() {
  equipe = document.getElementById("nomEquipe").value.trim();
  const data = await fetch("enigmes.json").then(r => r.json());

  if (!data[equipe]) {
    alert("Équipe inconnue !");
    return;
  }

  parcours = data[equipe];
  questionsDB = data.questions;

  document.getElementById("connexion").style.display = "none";
  document.getElementById("carte").style.display = "block";
}

async function ouvrirIle(bat) {
  if (progression >= parcours.length) {
    document.getElementById("enigme").innerHTML = "<p>🏆 Aventure terminée ! Trésor trouvé ! 🏆</p>";
    return;
  }

  const chambre = parcours[progression];
  const enigme = questionsDB[chambre];

  if (!enigme) {
    document.getElementById("enigme").innerHTML = `<p>❌ Erreur : chambre ${chambre} introuvable.</p>`;
    return;
  }

  document.getElementById("enigme").innerHTML = `
    <h2>${bat} - Chambre ${chambre}</h2>
    <p>${enigme.question}</p>
    <input id="reponse" placeholder="Entrez le code" autocomplete="off">
    <button onclick="valider('${enigme.code}')">Valider</button>
  `;
}

function valider(code) {
  const reponse = document.getElementById("reponse").value.trim().toLowerCase();
  if (reponse === code.toLowerCase()) {
    alert("✅ Bravo moussaillon !");
    progression++;
    document.getElementById("enigme").innerHTML = ""; // nettoie l'énigme
    if (progression >= parcours.length) {
      alert("🎉🎉🎉 TRÉSOR TROUVÉ ! 🎉🎉🎉");
      document.getElementById("enigme").innerHTML = "<p>🏆 Félicitations ! Vous avez gagné ! 🏆</p>";
    }
  } else {
    alert("❌ Essaie encore, matelot !");
  }
}