

let score = 0;
let userName = "Nathan";
console.log(userName,score);
document.addEventListener('input', function() {
    let inputName = document.getElementById("nameInput").value;
    userName = inputName;
    console.log(userName,score);
})

let currentQuestionIndex = 0;
let totalQuestions = '?';

let compteur = `${currentQuestionIndex} / ${totalQuestions}`;
let divCompteur = document.createElement("div");
divCompteur.innerHTML = `<h2>${compteur}</h2>`;
document.body.appendChild(divCompteur);

document.body.appendChild(document.createElement("hr"));

const questions = [
  {
    question: "Quel est la capitale de la Mongolie ?",
    options: ["Ouagadougou", "Oulan-Bator", "Sanaa", "Phnom Penh"],
    answerIndex: 1
  },
  {
    question: "Quel pays a le plus haut PIB par km² ?",
    options: ["Luxembourg", "Liechtenstein", "Monaco", "Suisse"],
    answerIndex: 2
  },
  {
    question: "Quel est le plus grand désert du monde ?",
    options: ["Sahara", "Désert d'Arabie", "Désert de Gobi", "Antarctique"],
    answerIndex: 3
  },
  {
    question: "Quel est le plus long fleuve du monde ?",
    options: ["Nil", "Amazone", "Yangzi Jiang", "Mississippi"],
    answerIndex: 1
  },
  {
    question: "Quel est le plus grand océan du monde ?",
    options: ["Océan Atlantique", "Océan Indien", "Océan Arctique", "Océan Pacifique"],
    answerIndex: 3
  }
];

console.log(questions[0].question);

let divQuiz = document.createElement("div"); 

function askQuestion (questions){
    divQuiz.innerHTML = `<h3>${questions[question].question}</h3>
    <ul id="optionsList">
        <li>${questions[question].options[0]}</li>
        <li>${questions[question].options[1]}</li>
        <li>${questions[question].options[2]}</li>
        <li>${questions[question].options[3]}</li>
    </ul>`;
    document.body.appendChild (divQuiz);
}



for (question in questions){

    askQuestion(questions);
    let
}







// const Voiture = {
//     marque: "Toyota",
//     modele: "Corolla",
//     année: 2020
// };
// for (let cleVoiture in Voiture){
//     console.log(cleVoiture + ":" + Voiture[cleVoiture]);
// };

// const fruits = ["pomme","banane","cerise"]

// var Mario = {
// nom : "Mario",
// costume : "rouge",
// pouvoir : "Fleur de feu"
// }

// for (paramMario in Mario){
//     console.log(paramMario + ":" + Mario[paramMario])
// }

// var powerUps = ["Champignon", "Fleur de feu", "Étoile"]

// for (power of powerUps){
//     console.log(power)
// }

// document.getElementById (img1)
// img1.setAttribute ("src","./img/luigi.png")

// document.getElementById (maDiv)
// maDiv.classList.remove("inactive")
// maDiv.classList.add("active")
// maDiv.classList.add("nouvelleClasse1","nouvelleClasse2")
// console.log(maDiv.classList)

// img1.setAttribute("alt","Image de Luigi")
// img1.setAttribute("title","Luigi")
// console.log(img1.classList)
// console.log(img1.getAttribute("title"))
// console.log(img1.getAttribute(a))

// let paragraph = document.createElement("p");
// paragraph.textContent = "Ceci est un nouveau paragraphe.";
// let conteneur = document.getElementById("conteneur")
// conteneur.appendChild(paragraph)

// let maDiv = document.getElementById("maDiv");
// maDiv.innerHTML = "Bonjour,<strong>Mario</strong>";
// maDiv.innerText = "Bonjour, Mario"

// let nom = "Luigi";
// let divSalut = document.createElement("div")
// divSalut.innerHTML = `<p>${nom}</p>
//                         <p>Salut</p>`;
// document.body.appendChild(divSalut)

// document.getElementById("clickMe").addEventListener('click', function() {
//     alert("CLICK");
// });

// document.getElementById("maDiv").addEventListener('mouseover', function() { document.getElementById("maDiv").style.backgroundColor = "lightgreen";})
// document.getElementById("maDiv").addEventListener('mouseout', function() { document.getElementById("maDiv").style.backgroundColor = "skyblue";})

// document.addEventListener('keypress', function() { alert("Problème interface Chaise-Clavier");})