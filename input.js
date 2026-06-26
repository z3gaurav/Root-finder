const readline = require("readline");

function input(callback) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question("Enter a: ", function(a) {
        rl.question("Enter b: ", function(b) {
            rl.question("Enter c: ", function(c) {
                callback(Number(a), Number(b), Number(c));
                rl.close();
            });
        });
    });
}

module.exports = input;