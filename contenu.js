/* =====================================================================
   C'EST LE SEUL FICHIER À MODIFIER pour changer le contenu du site.
   Ouvrez-le avec le Bloc-notes, changez les textes entre guillemets.
   ===================================================================== */
const SITE = {
  nom: "Eutou Mame Thiayga Gueye",
  bio: "La grande famille de Mame Thiayga Gueye, la racine, et de ses petits-fils.",

  /* Où se trouvent vos photos et vidéos.
     • Dans le dossier du site :  "media/"
     • Sur votre GitHub (dépôt public) :
         "https://raw.githubusercontent.com/UTILISATEUR/DEPOT/main/DOSSIER/"
       (remplacez UTILISATEUR, DEPOT et DOSSIER ; "main" est le nom de la branche)
     • Variante souvent plus rapide (réseau de diffusion) :
         "https://cdn.jsdelivr.net/gh/UTILISATEUR/DEPOT@main/DOSSIER/"
     Vous pouvez aussi mettre une adresse complète dans "fichier".          */
  dossier: "",   /* vide = les fichiers sont dans le même dépôt GitHub que le site */

  /* Les publications, dans l'ordre d'affichage.
     type : "photo" ou "video"
     fichier : le nom du fichier, OU une adresse complète https://...
     description : texte affiché avec la photo (peut rester vide)
     date : facultatif, "2026-12-25"
     titre : facultatif, pour les vidéos                                    */
  posts: [
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 10.54.09.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 10.54.43.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 10.55.18.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 11.06.25.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 11.07.37.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 11.08.01.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 11.10.45.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 11.13.27.jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 11.13.28 (1).jpeg", description: "", date: "2026-12-25" },
    { type: "photo", fichier: "WhatsApp Image 2026-12-25 at 11.13.28.jpeg", description: "", date: "2026-12-25" },
    { type: "video", fichier: "WhatsApp Video 2026-12-25 at 10.54.09.mp4", titre: "", description: "", date: "2026-12-25" },
    { type: "video", fichier: "WhatsApp Video 2026-12-25 at 11.14.55.mp4", titre: "", description: "", date: "2026-12-25" }
  ]
};
