const fs = require("fs");
const path = require("path");

const turnsMap = fs
    .readFileSync(path.join(__dirname, "../../../input/2025/1/i1.txt"), "utf8")
    .toString()
    .split("\n");

const turnSequenceClosure = () => {
    let currentTurn = 50;
    return (direction, distance) => {
        for (let i = 0; i < distance; i++) {
            if (direction === "L" && currentTurn === 0) {
                currentTurn = 99;
                continue;
            }

            if (direction === "R" && currentTurn === 99) {
                currentTurn = 0;
                continue;
            }

            currentTurn = direction === "L" ? currentTurn - 1 : currentTurn + 1;
        }
        return currentTurn === 0;
    };
};

const turnSequence = turnSequenceClosure();

const password = turnsMap.reduce((acc, turn) => {
    return turnSequence(turn.slice(0, 1), turn.slice(1)) ? ++acc : acc;
}, 0);

console.log(password);
