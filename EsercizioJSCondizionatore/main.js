

let temp = Number(prompt("Inserisci la temperatura attuale:"));

if (temp < -10) {
    console.log("copriti…ancora ti raffreddi");
} else if (temp < 0) {
    console.log("non e’ tanto il freddo quanto l’umidità’");
} else if (temp < 20) {
    console.log("non ci sono piu’ le mezze stagioni");
} else if (temp >= 30) {
    console.log("lu mare, lu sole, lu ientu");
} else if (temp < 30) {
  
    console.log("mi dia una peroni sudata");
}


//switch//

let temp = Number(prompt("Inserisci la temperatura attuale:"));

switch (true) {
    case (temp < -10):
        console.log("copriti…ancora ti raffreddi");
        break;
    case (temp < 0):
        console.log("non e’ tanto il freddo quanto l’umidità’");
        break;
    case (temp < 20):
        console.log("non ci sono piu’ le mezze stagioni");
        break;
    case (temp >= 30):
        console.log("lu mare, lu sole, lu ientu");
        break;
    case (temp < 30):
        console.log("mi dia una peroni sudata");
        break;
    default:
        console.log("Temperatura non pervenuta");
}
