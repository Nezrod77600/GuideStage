document.addEventListener('DOMContentLoaded', () => {
    const audioPlayer = document.getElementById('audioPlayer');
    const buttons = document.querySelectorAll('.btn-audio');
    
    // Garder une référence vers le bouton actuellement actif
    let currentButton = null;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const audioSource = button.getAttribute('data-src');
            
            if (!audioSource) return;

            // Scenario 1 : On clique sur le MÊME bouton qui était actif
            if (currentButton === button) {
                if (audioPlayer.paused) {
                    // Si c'était en pause --> On relance la lecture
                    audioPlayer.play()
                        .then(() => updateStyle('playing', button))
                        .catch(e => console.error("Erreur reprise", e));
                } else {
                    // Si ça jouait --> On met en PAUSE
                    audioPlayer.pause();
                    updateStyle('paused', button);
                }
            } 
            // Scenario 2 : On clique sur un NOUVEAU bouton (le précédent s'arrête)
            else {
                // On réinitialise l'ancien bouton s'il existe (couleurs normales)
                if (currentButton) {
                    updateStyle('default', currentButton);
                }

                // On change de source
                audioPlayer.src = audioSource;
                currentButton = button; // C'est le nouveau bouton actif

                // On charge et lance
                audioPlayer.load();
                audioPlayer.currentTime = 0; // Commencer au début
                
                audioPlayer.play()
                    .then(() => {
                        updateStyle('playing', button);
                    })
                    .catch(error => {
                        console.error("Erreur lecture :", error);
                        alert("Erreur fichier: " + audioSource);
                        updateStyle('error', button);
                        currentButton = null; // Reset si erreur
                    });
            }
        });
    });

    // Remettre le bouton à l'état normal quand la lecture se termine toute seule
    audioPlayer.addEventListener('ended', () => {
        if (currentButton) {
            updateStyle('default', currentButton);
            currentButton = null;
        }
    });

    // --- Fonction de gestion des styles ---
    function updateStyle(state, btn) {
        if (!btn) return;
        
        // Reset de base for styles changed by JS
        btn.style.transform = "scale(1)";

        if (state === 'default') {
            // Style normal NON ACTIF
            btn.style.backgroundColor = "#333333";
            btn.style.color = "#FFFF00";
            btn.style.borderColor = "#FFFFFF";
            btn.style.borderWidth = "6px"; // Épaisseur normale définie dans le CSS
        } 
        else if (state === 'playing') {
            // Style ACTIF EN LECTURE (Vert + Jaune)
            btn.style.backgroundColor = "#FFFF00"; // Fond Jaune
            btn.style.color = "#000000";           // Texte Noir
            btn.style.borderColor = "#00FF00";     // Bordure VERTE
            btn.style.borderWidth = "10px";        // Bordure plus épaisse
            btn.style.transform = "scale(1.02)";   // Légèrement plus grand
        } 
        else if (state === 'paused') {
            // Style ACTIF MAIS EN PAUSE (Orange + Jaune)
            btn.style.backgroundColor = "#FFFF00"; // Toujours Fond Jaune (car sélectionné)
            btn.style.color = "#000000";
            btn.style.borderColor = "#FF8C00";     // Bordure ORANGE FONCÉ pour signaler la pause
            btn.style.borderWidth = "10px";
        }
        else if (state === 'error') {
            btn.style.borderColor = "red";
        }
    }
});
