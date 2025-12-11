export function kalkulator(angka1, angka2, operator) {
    switch (operator) {
        case "+" : //penambahan
            return angka1 + angka2;

        case "-":
            return angka1 - angka2;

        case "/":
            if (angka2 === 0) return "Error: Pembagian dengan 0!";
            return angka1 / angka2;

        case "*":
            return angka1 * angka2;
        
        default:
            return "Operator tidak valid!";
    }
}