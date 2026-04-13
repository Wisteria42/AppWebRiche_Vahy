document.addEventListener("DOMContentLoaded",() =>{

    const descriptions = {
        "ensibs_300.jpg" : "L'ENSIBS est une école d'ingénieurs associée au réseau Polytech et toutes ces formations sont habilitées par la Commission des Titres d'Ingénieurs (CTI) et accessibles après un bac +2 ou après le bac, grâce à nos 2 cycles pré-ingénieurs accessibles avec le concours Geipi Polytech",
        "IAE.png" : "L'IAE Bretagne Sud propose une offre de formation diversifiée, allant de la 1ère année de Licence au Doctorat, en adéquation avec les besoins des entreprises, pour préparer les managers de demain.",
        "ubs-fac-sciences.jpg":"Les masters proposés par la faculté leur permettent, ensuite, de se spécialiser dans le domaine de la pratique contractuelle et du contentieux des affaires ou dans le domaine du droit public et des collectivités territoriales.",
        "ubs-faculte-dsp.jpg":"Installée dans des bâtiments modernes sur le campus de Tohannic, la Faculté Droit & Science Politique de Vannes offre aux étudiants, depuis 50 ans, une formation de qualité, aux débouchés variés.",
        "ubs-iut.jpg":"Autour de l’IUT : l’école d’infirmières (IFSI), le Lycée Agricole du Gros Chêne, l’École de Musique et les autres établissements du centre-ville traduisent la diversité et le dynamisme de l’Enseignement Supérieur. ",
        "ubs-fa-lettre.jpg":"La Faculté, située sur le campus de Lorient, accueille chaque année environ 2000 étudiant·es. Nous proposons des formations de la licence au doctorat dans les domaines des lettres & langues et sciences humaines & sociales.",
    }



    const zone = document.getElementById("description-text");
    document.addEventListener("click",(e) => {
        const nom = e.target.getAttribute("src");
        zone.textContent = descriptions[nom] || "No description available";
    });

});