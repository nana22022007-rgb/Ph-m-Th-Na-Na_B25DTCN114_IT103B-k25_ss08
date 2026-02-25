const players = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson"
];


function getUpperNames(playerNames) {
    let upperNames = playerNames.map((name) => {
        return name.toUpperCase()
    });
    return upperNames
}

let result = getUpperNames(players);
console.log(result);
