function etudiant(nom, filiere, age, sexe) {
    console.log(`${nom} suit la filière ${filiere}`);

    if (age < 18) {
        console.log(`${nom} est mineur(e)`);
    } else {
        console.log(`${nom} est majeur(e)`);
    }

    // 3. Structure Switch pour le sexe (plus lisible)
    switch (sexe.toLowerCase()) {
        case "homme":
            console.log(`${nom} est un homme`);
            break;
        case "femme":
            console.log(`${nom} est une femme`);
            break;
        default:
            console.log(`${nom} : sexe non reconnu`);
    }
    
    console.log("-----------------------------------");
}

// Tests
etudiant("David", "Gestion", 20, "Homme");
etudiant("Thu", "Informatique", 16, "Femme"); 
etudiant("Alex", "Droit", 18, "femme");          