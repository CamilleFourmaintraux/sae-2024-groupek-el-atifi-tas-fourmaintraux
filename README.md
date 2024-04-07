
# SAÉ 4.A.01.2 - Développement d'une application complexe

Objectif : Réaliser un jeu en ligne multi-joueur de type "shoot them up" par équipe de 3.

## Sommaire

1. [Participants](#participants)
2. [Diagrammes des communications client/serveur](#diagrammes-des-échanges-clientserveur)
3. [Milestones](#milestones)
    - [Version Basique](#version-basique-prototype) : [Difficultés techniques rencontrées](#difficultés-techniques)
    - [Version Intermédiaire](#version-intermédiaire) : [Difficultés techniques rencontrées](#difficultc3a9s-techniques-1)
    - [Version Avancée](#version-avancée) : [Difficultés techniques rencontrées](#difficultc3a9s-techniques-2)
    - [Version Achevée](#version-achevé) : [Difficultés techniques rencontrées](#difficultc3a9s-techniques-3)
4. [Ce dont on est le plus fier](#ce-dont-on-est-le-plus-fier)
5. [Les vues](#les-vues)
6. [Bon à savoir](#bon-à-savoir)
    - [Pouvoirs](#pouvoirs)
    - [Ennemis](#ennemies)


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

Ici la plus grande difficulté à été de faire le système de collision. Au final nous avons créer une classe Entity qui gère les collisions et que tous les autres classes étendent, de cette manière n'importe quel chose dans notre jeu peut détecter n'importe quel autre, selon ce qu'on veut. Une collision est un objet javascript conteannt 4 coordonnées : les quatres sommets du carré qui représentent la hit-box des entités. Lorsque l'on veut détecter la collision entre deux entités, on calcule celle qui est la plus grande, puis on vérifie si l'entité plus petite à au moins l'un de ses quatres points de collisions dans la plus grande. Si oui, alors il y a collision. Ce système n'est pas parfait, car il ne fonctionne quasiment uniquement avec des collions carrés, dans le cas de collisions plus particulières, ce système n'est plus du tout efficace et donc limite la forme que peuvent prendre les collisions. On ne s'en est pas rendu compte au début, car nos ennemis avait des formes basiques mais c'est pour cela que le laser à une collision en réalité à peu plus grande que ce qu'on affiche, afin d'éviter des bugs. C'est aussi ce qui nous a donné l'idée de donner un bouclier au boss, en plus de permettre de montrer aux joueurs qu'ils lui causent bel et bien des dégâts et de le rendre plus original, ce bouclier permet de justifier de donner au boss une collision bien carré, sans donner l'impression d'un bug.

### Version intermédiaire

[![Js'em up - Version intermédiaire](client/public/res/readme/videos/versionInter.gif)](https://youtu.be/rzeatNjpwzo?si=hG4XgnI-TwyCBMjX "Js'em up - Version intermédiaire")

#### Description

Dans cette deuxième version, nous avons voulu tester d'ajouter plus de fonctionnalités, encore une fois sans nous soucier de l'apparence du jeu, uniquement la jouabilité. Dans cette version, nous avons ajouté :

- les premiers élements de ATH (les vies, les vagues, le score)
- différents types d'ennemis
- la possibilité aux ennemis de tirer et de blesser le joueur
- Premiers ajouts d'images
- Ajouts d'un formulaire de 'connexion' demandant le pseudo pour l'afficher au dessus du joueur en jeu.

#### Difficultés techniques

La plus grande difficulté que nous avons rencontré dans cette version à été de chargé les images afin qu'elles s'affichent correctement dans le jeu. Il a fallu créer un ImageLoader, qui doit chargé les images dans le jeu dès le début, afin qu'elles soient disponible dès qu'on en a besoin après une fois dans le jeu. De même pour les effets sonores qui avaient le même problème, donc nous avons utilisé la même solution.

### Version avancée

[![Js'em up - Version avancée](client/public/res/readme/videos/versionAvance.gif)](https://youtu.be/ovonGu42MWU?si=YLLNJVyrEQalhvs1 "Js'em up - Version avancée")

#### Description

Cette troisième version améliore l'écran de connexion ainsi que les déplacements en ajoutant l'accélération et l'inertie.
De plus, cette version ajoute aussi :

- Un écran de GameOver quand le joueur n'a plus de vie
- Un fond d'écran qui défile
- Les premiers effets sonores
- Plus d'images, amélioration des effets visuels
- Introduction au multijoueur

#### Difficultés techniques

C'est à cette version que nous avons introduis le multijoueur.
La transition du jeu complet solo en un jeu complet multijoueur était trop compliqué, nous avons donc dû repartir de zéro, et tout recoder jusqu'ici en incluant cette fois-ci le multijoueur afin que le projet puisse fonctionner.
Repartir de zéro nous a aussi parmis de revoir certains aspects de notre jeu, et de les améliorer, en prenant en compre cette fois-ci le côté multijoueur du gameplay.

### Version achevé

[![Js'em up - Version achevée](client/public/res/readme/videos/versionFinal.gif)](https://www.youtube.com/watch?v=kP4sE6ihUc4 "Js'em up - Version achevée")

#### Description

Dans cette quatrième version et version finale du jeu, nous avons ajouté les salles(room) afin que plusieurs parties puissent être jouées en même temps indépendamment les unes des autres.

#### Difficultés techniques

Améliorer les performances et ajouter les rooms ont étés les plus gros défis de cette dernière versions.
Nous avons eu beaucoup de difficulté avec les rooms car elles permettaient à un client d'être dans plusieurs rooms en même temps, ce qui donnait un résultat ...psychédélique. Après des séances intensives de réflexions, on s'est rendu compte que nous avions juste oublié de dire à la socket de quitter la room associé avant d'en rejoindre une autre.

## Points d'améliorations possible

Pour ce projet, ce qui serais le plus important à améliorer ce sont les performances. Le serveur à parfois du mal à suivre si il y a trop de client ou trop d'élements à l'écran.
Le deuxième plus important serait d'ajouter plus de fonctionnalités pour rendre le jeu plus riche, comme des niveaux, choix entre différents skin pour le joueur, plus de Boss, etc...

## Ce dont on est le plus fier

Dans ce projet, nous sommes fier d'avoir réussi à respecter le cahier des charges, tout en ayant pu ajouter la plupart des fonctionnalités suplémentaires que nous voulions. De plus, nous sommes particulièrement fier du fait que le jeu est globalement plutôt satisfaisant à jouern grâce aux déplacements du joueur, ses tirs, l'inertie, l'accélération... tout ça s'emboitent bien et rendent le jeu plutôt agréable à jouer, de même pour les effets de particules et les effets sonore qui participent aussi à rendre le jeu satisfaisant.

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

## Bon à savoir

### Pouvoirs :

- Invincible : Rend le joueur invincible pendant un temps limité. Moins il reste de temps, plus le bouclier clignote.

- Life : Ajoute une vie aux vies de l'équipe.

- ScoreMultiplier : Multiplie tous les points obtenus pendant un temps limité.

- Ice : Réduis l'inertie, causant un effet de glissade et rendant le vaisseau pus rapide mais aussi plus difficile à contrôler.

- Perforation : Les tirs ne se détruisent pas au contact d'un ennemis, permettant notamment de détruire en un coup les astéroides ou plusieurs ennemies à la fois ou même d'infliger de très lourds dégâts aux boss.

- Laser : Tire en continu un laser pedant un temps court. Le laser détruit tout sur son passage sauf les boss.
Ce bonus est donc similaire à celui de perforation à la différence qu'il est plus puissant mais dure bien moins longtemps et n'est pas efficace contre les boss.

- TriShot : Extrêment puissant mais très court, ce bonus permet de tirer trois balles dans trois directions différentes en même temps, réduisant en charpie vos ennemis.

### Ennemies

La valeur, la force et la quantité d'ennemis dépend de la difficulté.

#### Navette
![Navette](client/public/res/images/enemy0.png)

L'ennemi le plus faible, se contente d'avancer tout droit. Au moins sa couleur siombre le rend un peu plus discret que les autres.

Valeurs : 10


#### Vaisseau
![Vaisseau](client/public/res/images/enemy1.png)

Similaire à la navette, à la différence qu'il se déplace de haut en bas, les rendant plus compliqué à atteindre.

Valeur : 12

#### Chasseur
![Chasseur](client/public/res/images/enemy2.png)

Possède les mêmes capacités de déplacements que la navette ou le vaisseau, mais en un peu moins rapide. Sa grande force est sa capacité à tirer, ses tirs étant petits et rapides, ils sont parfosi compliqué à éviter. C'est l'ennemi le plus dangereux.

Valeur : 20

#### Astéroide
![Astéroide](client/public/res/images/asteroid1.png)

Les astéroides bougent en ligne droite. Ils sont assez gros et ils ont plusieurs points de vies. Chaque fois qu'ils sont touchés, leur taille rétrécit, les rendant de plus en plus difficile à toucher.

Valeur : 25

#### Boss
![Boss](client/public/res/images/boss.png)

Les boss sont une version améliorée et sous stéroides des chasseurs. Ils ont le même déplacement, à la différence qu'ils tirent deux fois plus vite et que leurs tirs ont l'effet de perforation, pouvant ainsi détruire plusieurs joueurs à la fois.
Ils ont une grande quantité de vies, plusieurs joueurs devront se mettre à lui tirer dessus ensemble pour le vaincre dans les difficultés les plus dures. Leurs boucliers les immunises aux lasers, mais les laisse sensible aux tirs perforants.

Valeur : 50