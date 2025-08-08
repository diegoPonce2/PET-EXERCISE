function getPetExerciseInfo(tipoMascota, edad){
     tipoMascota = tipoMascota.toLowerCase();

    if (tipoMascota === "perro") {
        if (edad < 1) {
            return "Los cachorros necesitan pequeñas y frecuentes sesiones de juego";
        } else if (edad <= 7) {
            return "Los perros a esta edad necesitan caminatas diarias y sesiones de juego";
        } else {
            return "Los perros viejos necesitan caminatas más cortas";
        }
    }

    if (tipoMascota === "gato") {
        if (edad < 1) {
            return "Los gatitos necesitan frecuentes sesiones de juego";
        } else if (edad <= 7) {
            return "Los gatos a esta edad necesitan jugar diariamente";
        } else {
            return "Los gatos viejos necesitan sesiones de juego más cortas";
        }
    }

    if (tipoMascota === "ave") {
        if (edad < 1) {
            return "Las aves jóvenes necesitan mucho espacio para volar";
        } else if (edad <= 7) {
            return "Las aves necesitan jugar diariamente y un lugar para volar";
        } else {
            return "Las aves mayores necesitan descansar más, pero siguen ocupando un lugar para volar";
        }
    }

    return "Tipo de mascota inválida";

    

}