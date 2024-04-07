
# SAÉ 4.A.01.2 - Développement d'une application complexe

Objectif : Réaliser un jeu en ligne multi-joueur de type "shoot them up" par équipe de 3.

## Participants

- [Yliess El Atifi](yliess.elatifi.etu@univ-lille.fr)
- [Fourmaintraux Camille](camille.fourmaintraux.etu@univ-lille.fr)
- [Atilla Tas](atilla.tas.etu@univ-lille.fr)

## Diagrammes des échanges client/serveur

![Crédits](client/public/res/readme/images/diagrammeCvS.png)
![Crédits](client/public/res/readme/images/diagrammeSvC.png)

### Explications

Le serveur s'occupe de tout les calculs du jeu et envoie juste les données nécessaire aux client pour leur permettre d'afficher ce qu'il se passe.

#### Diagramme Client vers Serveur :
- ***Connexion WebSocket :*** prévient le serveur qu'un nouveau joueur est connecté.
- ***verifRoomExit*** : vérifie que la room que le joueur essaye de rejoindre existe bel et bien
- ***roomExisted*** : permet au serveur de confirmer au client que la room existe.
- ***submit*** : c'est un message important car il permet soit de joindre une partie, soit d'en créer une, en fonction de données contenues dans data.
- ***keys*** : la flèche va dans les deux sens car dès qu'un client entre dans une partie, un échange constant entre est établi afin de transmettre les touches du client au serveur et permettre de mettre à jour le déplacement du joueur en fonction de celles-ci.
- ***restart*** : prévient le serveur que le client souhaite redémarrer la partie.
- ***mainmenu*** : prévient le serveur que le client souhaite revenir à l'écran d'accueil.
- ***disconnect*** : prévient dès qu'un joueur se déconnecte.

#### Diagramme Serveur vers Client:
- ***roomJoined*** : prévient le client dès qu'il rejoint une room afin qu'il puisse afficher le code associé.
- ***playerQuantity*** : dès que le serveur reçoit un changement quant au nombre de joueurs (par exemple lors d'une connexion ou d'une déconnexion), il envoie le nouveau nombre aux clients pour qu'ils puissent mettre à jour le compteur de la page d'accueil.
- ***game*** : c'est un message important car il contient toute les données nécessaire pour permettre aux clients d'afficher le jeu. Plutôt que de multiplier les différents messages entre clients et serveur, nous avons décidés de regrouper toutes les données à envoyer dans un seul objet.
- ***gameOver*** : de la même manière qu'on envoie toutes les données d'une partie en un seul coup, on envoie un ensemble de données à la fin d'une partie pour permettre au client déjà, de savoir que la partie est finie, mais aussi d'afficher ce qu'il à besoin.
- ***time*** : dans notre jeu, on modifie des valeurs chaque secondes, notamment évidemment le temps. Dès que celui est modifié, on l'envoie aux joueurs pour qu'ils puissent le mettre à jour et qu'il soit synchronisé avec chaque joueurs.
- ***playersKeys*** : on met à jour le joueur avec les nouveaux inputs.
- ***score*** : à la fin d'une partie, on envoie les données contenues du tableau des scores aux clients pour qu'ils puissent l'afficher.

## Milestones

### Version basique (prototype)

[![Js'em up - Version Basique](client/public/res/readme/videos/versionBasique.gif)](https://youtu.be/hXNVR_3hmsA?si=EE5EIjuoLRbV4R31 "Js'em up - Version basique")

#### Description

L'objectif de ce prototype était de comprendre tout ce qui était nécessaire pour faire la base du jeu. C'est à dire comment :

- dessiner avec le canvas
- faire une boucle de jeu
- récupérer les inputs du joueur
- comment déclencher un tir
- faire des déplacements fluides
- détecter des collisions

#### Difficultés techniques

Ici la plus grande difficulté à été de faire le système de collision. Au final nous avons créer une classe Entity qui gère les collisions et que tous les autres classes étendent, de cette manière n'importe quel chose dans notre jeu peut détecter n'importe quel autre, selon ce qu'on veut.

### Version intermédiaire

[![Js'em up - Version intermédiaire](client/public/res/readme/videos/versionInter.gif)](https://youtu.be/rzeatNjpwzo?si=hG4XgnI-TwyCBMjX "Js'em up - Version intermédiaire")

#### Description

Dans la 2ème Milestone, nous avons voulu tester d'ajouter plus de fonctionnalités, encore une fois sans nous soucier de l'apparence du jeu, uniquement la jouabilité. Dans cette version, nous avons ajouté :

- les premiers élements de ATH (les vies, les vagues, le score)
- différents types d'ennemis
- la possibilité aux ennemis de tirer et de blesser le joueur
- Premiers ajouts d'images
- Ajouts d'un formulaire de 'connexion' demandant le pseudo pour l'afficher au dessus du joueur en jeu.

#### Difficultés techniques

La plus grande difficulté que nous avons rencontré dans cette version à été de chargé les images afin qu'elles s'affichent correctement dans le jeu. Il a fallu créer un ImageLoader, qui doit chargé les images dans le jeu dès le début, afin qu'elles soient disponible dès qu'on en a besoin après une fois dans le jeu.

### Version avancée

[![Js'em up - Version avancée](client/public/res/readme/videos/versionAvance.gif)](https://youtu.be/ovonGu42MWU?si=YLLNJVyrEQalhvs1 "Js'em up - Version avancée")

#### Description

Cette version améliore l'écran de connexion ainsi que les déplacements en ajoutant l'accélération et l'inertie.
De plus, cette version ajoute aussi :

- Un écran de GameOver quand le joueur n'a plus de vie
- Un fond d'écran qui défile
- Les premiers effets sonores
- Plus d'images, amélioration des effets visuels
- Introduction au multijoueur

#### Difficultés techniques

C'est à cette version que nous avons introduis le multijoueur.
La transition du jeu complet solo en un jeu complet multijoueur était trop compliqué, nous avons donc dû repartir de zéro, et tout recoder jusqu'ici en incluant cette fois-ci le multijoueur afin que le projet puisse fonctionner.

### Version achevé

[![Js'em up - Version achevée](client/public/res/readme/videos/versionFinal.gif)](https://www.youtube.com/watch?v=kP4sE6ihUc4 "Js'em up - Version achevée")

#### Description

Dans cette version finale du jeu, nous avons ajouté les salles(room) afin que plusieurs parties puissent être jouées en même temps indépendamment les unes des autres.

#### Difficultés techniques

Améliorer les performances et ajouter les rooms ont étés les plus gros défis de cette dernière versions.

## Points d'améliorations possible

Pour ce projet, ce qui serais le plus important à améliorer ce sont les performances. Le serveur à parfois du mal à suivre si il y a trop de client ou trop d'élements à l'écran.
Le deuxième plus important serait d'ajouter plus de fonctionnalités pour rendre le jeu plus riche, comme des niveaux, choix entre différents skin pour le joueur, plus de Boss, etc...

## Ce dont on est le plus fier

Dans ce projet, nous sommes fier d'avoir réussi à respecter le cahoer des charges, tout en ayant pu ajouter la plupart des fonctionnalités suplémentaire que nous voulions. De plus, nous sommes particulièrement fier des déplacements du joueur, ses tirs, l'inertie, l'accélération, tout ça s'emboitent bien et rendent le jeu plutôt agréable à jouer, de même pour les effets de particules et les effets sonore qui participent aussi à rendre le jeu satisfaisant.

Le jeu est disponible en ligne et jouable à plusieurs à tout moment en suivant ce lien : [js-em-up_herokuapp](https://js-em-up-15d394d3335f.herokuapp.com/)


## Les Vues

### L'accueil - Rejoindre une partie
![Rejoindre une partie](client/public/res/readme/images/ViewFormulaire1.png)

### L'accueil - Créer une partie
![Créer une partie](client/public/res/readme/images/ViewFormulaire2.png)

### Lorsque l'on est en jeu
![En jeu](client/public/res/readme/images/ViewInGame.png)

### L'écran de Game Over
![Game Over](client/public/res/readme/images/ViewGameOver.png)

### Le tableau des scores
![Tableau des scores](client/public/res/readme/images/ViewScoreBoard.png)

### Les crédits
![Crédits](client/public/res/readme/images/ViewCredits.png)