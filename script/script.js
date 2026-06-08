const listeFormes = [
    { 
        nom: "rouge",
        couleur: "red" 
    },
    { 
        nom: "vert", 
        couleur: "green" 
    },
    { 
        nom: "bleu", 
        couleur: "blue"
    },
    { 
        nom: "jaune", 
        couleur: "orange" 
    }
]

let codeSecret = []
let choixJoueur = []
let coupsRestants = 10
let secondes = 20
let intervalTimer

function genererSecret() {
    codeSecret = []
    for (let i = 0; i < 4; i++) {
        const hasard = Math.floor(Math.random() * listeFormes.length)
        codeSecret.push(listeFormes[hasard])
    }
    console.log(codeSecret)
}

function demarrerTimer() {
    secondes = 20
    clearInterval(intervalTimer)
    document.getElementById("timer").textContent = "Temps restant : " + secondes + " secondes"
    
    intervalTimer = setInterval(function() {
        secondes--
        document.getElementById("timer").textContent = "Temps restant : " + secondes + " secondes"
        
        if (secondes <= 0) {
            clearInterval(intervalTimer)
            validerCoup()
        }
    }, 1000)
}

function mettreAJourAffichage() {
    for (let i = 0; i < 4; i++) {
        const laCase = document.getElementById("case-" + i)
        if (choixJoueur[i]) {
            laCase.style.backgroundColor = choixJoueur[i].couleur
        } else {
            laCase.style.backgroundColor = "#d9c4b0"
        }
    }
}

function ajouterForme(index) {
    if (choixJoueur.length < 4) {
        choixJoueur.push(listeFormes[index])
        mettreAJourAffichage()
    }
}

function validerCoup() {
    //  null si moins de 4 choix // 
    while (choixJoueur.length < 4) {
        choixJoueur.push(null)
    }
    mettreAJourAffichage()
    
    let bienPlaces = 0
    let malPlaces = 0
    
    const dejaCompteSecret = [false, false, false, false]
    const dejaCompteJoueur = [false, false, false, false]
    
    for (let i = 0; i < 4; i++) {
        if (choixJoueur[i] !== null && choixJoueur[i].nom === codeSecret[i].nom) {
            bienPlaces++
            dejaCompteSecret[i] = true
            dejaCompteJoueur[i] = true
        }
    }
    
    for (let i = 0; i < 4; i++) {
        if (choixJoueur[i] !== null && !dejaCompteJoueur[i]) {
            for (let j = 0; j < 4; j++) {
                if (!dejaCompteSecret[j] && choixJoueur[i].nom === codeSecret[j].nom) {
                    malPlaces++
                    dejaCompteSecret[j] = true
                    break
                }
            }
        }
    }
    
    ajouterDansHistorique(choixJoueur, bienPlaces, malPlaces)
    coupsRestants--
    document.getElementById("nbCoups").textContent = "Tentatives restantes : " + coupsRestants
    
    if (bienPlaces === 4) {
        document.getElementById("message").textContent = "Youpiiiii !  tu as trouvé champion  !"
        bloquerLesFormes()
        clearInterval(intervalTimer)
        return
    }
    
    if (coupsRestants <= 0) {
        document.getElementById("message").textContent = "Oupsiiii, t'as perdu!"
        bloquerLesFormes()
        clearInterval(intervalTimer)
        return
    }
    
    choixJoueur = []
    mettreAJourAffichage()
    demarrerTimer()
}

function ajouterDansHistorique(proposition, bienPlaces, malPlaces) {
    const historique = document.getElementById("historique")
    const ligne = document.createElement("div")
    ligne.classList.add("ligne-essai")
    
    for (let i = 0; i < proposition.length; i++) {
        const petiteCase = document.createElement("div")
        petiteCase.classList.add("petite-case")
        
        if (proposition[i] !== null) {
            petiteCase.style.backgroundColor = proposition[i].couleur
        } else {
            petiteCase.style.backgroundColor = "#d9c4b0"
        }
        
        ligne.appendChild(petiteCase)
    }
    
    const indice = document.createElement("span")
    indice.classList.add("resultat-indice")
    indice.textContent = bienPlaces + " bien placé  /  " + malPlaces + " mal placés"
    ligne.appendChild(indice)
    
    historique.appendChild(ligne)
}

function bloquerLesFormes() {
    const tousLesBoutons = document.querySelectorAll(".forme")
    for (let i = 0; i < tousLesBoutons.length; i++) {
        tousLesBoutons[i].disabled = true
    }
    document.getElementById("btn-valider").disabled = true
}

document.getElementById("btn-valider").addEventListener("click", function() {
    if (choixJoueur.length < 4) {
        return
    }
    validerCoup()
})



document.getElementById("btn-reset").addEventListener("click", function() {
    choixJoueur = []
    coupsRestants = 10
    document.getElementById("historique").innerHTML = ""
    document.getElementById("message").textContent = ""
    document.getElementById("nbCoups").textContent = "Tentative restante : 10"
    
    const tousLesBoutons = document.querySelectorAll(".forme")
    for (let i = 0; i < tousLesBoutons.length; i++) {
        tousLesBoutons[i].disabled = false
    }
    document.getElementById("btn-valider").disabled = false
    
    mettreAJourAffichage()
    genererSecret()
    demarrerTimer()
})

document.getElementById("rouge").addEventListener("click", function() {
    ajouterForme(0)
})
document.getElementById("vert").addEventListener("click", function() {
    ajouterForme(1)
})
document.getElementById("bleu").addEventListener("click", function() {
    ajouterForme(2)
})
document.getElementById("jaune").addEventListener("click", function() {
    ajouterForme(3)
})

genererSecret()
demarrerTimer()

