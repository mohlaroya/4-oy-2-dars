// function m(birinchi) {
//     let natija = Number(birinchi);
//     let amal = null; 

//     return function(keyingi) {
//         if (keyingi === "=") {
//             return natija; 
//         }
//         if (keyingi === "+" || keyingi === "-" || keyingi === "*" || keyingi === "/") {
//             amal = keyingi; 
//             return m2;
//         }
//     }

    
//     function m2(son) {
//         son = Number(son);
//         if (amal === "+") natija += son;
//         if (amal === "-") natija -= son;
//         if (amal === "*") natija *= son;
//         if (amal === "/") natija /= son;
//         return m3;
//     }

   
//     function m3(belgi) {
//         if (belgi === "=") {
//             return natija;
//         }
//     }
// }


// console.log(m("5")("+")("4")("=")); 






function m(a) {
    let natija = Number(a); 
    let amal = null;

    
    const amallar = {
        "+": (x, y) => x + y,
        "-": (x, y) => x - y,
        "*": (x, y) => x * y,
        "/": (x, y) => x / y
    };

    function next(b) {
        if (b === "=") return natija; 

 
        if (amallar[b]) {
            amal = b;
            return next;
        }

       
        natija = amallar[amal](natija, Number(b));
        return next;
    }

    return next;
}


console.log(m("5")("+")("4")("="));