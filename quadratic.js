function roots(a, b, c) {
    let d = b * b - 4 * a * c;

    if (d > 0) {
        let r1 = (-b + Math.sqrt(d)) / (2 * a);
        let r2 = (-b - Math.sqrt(d)) / (2 * a);
        console.log("Root 1 =", r1);
        console.log("Root 2 =", r2);
    }
    else if (d == 0) {
        let r = -b / (2 * a);
        console.log("Both roots are =", r);
    }
    else {
        console.log("Roots are imaginary");
    }
}

module.exports = roots;