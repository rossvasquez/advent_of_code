const fs = require("fs");
const path = require("path");

const turnsMap = fs
    .readFileSync(path.join(__dirname, "../../../input/2025/1/i1.txt"), "utf8")
    .toString()
    .split("\n");

const turnSequenceClosure = () => {
    let currentTurn = 50;
    return (direction, distance) => {
        let zero_hits = 0;

        for (let i = 0; i < distance; i++) {
            const c1 = direction === "L" && currentTurn === 0;
            const c2 = direction === "R" && currentTurn === 99;

            if (!c1 && !c2) {
                direction === "L" ? currentTurn-- : currentTurn++;
            } else {
                if (c1) currentTurn = 99;
                currentTurn = 0;
            }

            if (currentTurn === 0) {
                zero_hits++;
            }
        }

        return zero_hits;
    };
};

const turnSequence = turnSequenceClosure();

const password = turnsMap.reduce((acc, turn) => {
    return acc + turnSequence(turn.slice(0, 1), turn.slice(1));
}, 0);

console.log(password);
