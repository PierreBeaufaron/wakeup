# Réveil matin

1/ Le groupe de constantes récupère les différents éléments du DOM pour affichage et interactions.

2/ Le deux boucle for permette de peupler les select.

3/ La fonction transforme les options des select choisies par l'utilisateur en chaine de caractère et l'attribut à la variable alarmTime.
    Elle permet également de changer l'état de l'interface et d'autoriser ou non la saisie grace au booléen isAlarmSet.
    Elle stocke l'heure choisie dans le local storage pour la récupérer au chargement de la page.
    Elle permet d'annuler l'alarme et son stockage quand isAlarmSet est true.

4/ Le setInterval récupère l'heure qu'il est et la transforme en une chaoine de caractère comparable avec alarmTime.
    Chaque seconde, il verifie l'égalité des veleurs.
    Quand elles sont égales, il déclenche l'alarme.

5/ La fonction unlockAudioOnce permet de débloquer la sonnerie à n'importe quelle action après le rechargement de la page.
    Sans interaction, elle est bloquée par le navigateur. 
