// Problem-01
function totalFine(fare) {
    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";
    }
    let surcharge = fare * 0.2;
    let serviceCharge = 30;
    let total = fare + surcharge + serviceCharge;
    return total;
}

// Problem-02
function onlyCharacter(str) {
    if (typeof str !== "string")
         return "Invalid";
    return str.split(" ").join("").toUpperCase();
}

// Problem-03
function bestTeam(player1, player2) {
    if (typeof player1 !== "object" || typeof player2 !== "object" ) {
        return "Invalid";
    }
    let total1 = player1.foul + player1.cardY + player1.cardR;
    let total2 = player2.foul + player2.cardY + player2.cardR;
    if (total1 < total2) {
        return player1.name;
    } else if (total2 < total1) {
        return player2.name;
    } else {
        return "Tie";
    }
}

// Problem-04
function isSame(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }
    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}

// Problem-05
function resultReport(marks) {
   
    if (!Array.isArray(marks)) 
        return "Invalid";

    if (marks.length === 0)
        
    return { finalScore: 0, pass: 0, fail: 0 };

    let sum = 0, pass = 0, fail = 0;

    for (let m of marks) {
        sum += m;
        if (m >= 40)
             pass++;
        else 
            fail++;
    }

    let avg = Math.round(sum / marks.length);

    return { finalScore: avg, pass: pass, fail: fail };
}


// ===== TEST CASES =====
// এখানে শুধু টেস্ট করার জন্য
console.log(totalFine("200")); // 270
console.log(totalFine(0)); // Invalid
console.log(totalFine("65")); // Invalid

console.log(onlyCharacter(" ha ck m e 1 @ru.c  n  ")); // HELLOWORLD
console.log(onlyCharacter(["hack", "me"])); // Invalid

console.log(bestTeam(
    { name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
    { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
)); // Brazil

console.log(bestTeam(
    { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
    { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
)); // Tie

console.log(isSame([1, 2, 3], [1, 2, 3])); // true
console.log(isSame([1, 2, 3], [1, 2, 4])); // false
console.log(isSame([1, "4", 4], [1, 4, 4])); // false
console.log(isSame(256, [2, 5, 6])); // Invalid

console.log(resultReport([])); // { finalScore: 0 , pass: 0, fail: 0 }
console.log(resultReport([98, 87, 67, 91, 92, 33, 87])); // { finalScore: 79, pass: 6, fail: 1 }
console.log(resultReport(100)); // Invalid
