//Jaeden Salandanan
//101324631

//Question 1
function capitalFirstLetters(str) {
    return str
        .split(" ") 
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)) 
        .join(" ");
}

let word1 = "the quick brown fox";
console.log(capitalFirstLetters(word1));

//Question 2
function largestIntegers(a, b, c) {
    return Math.max(a, b, c);
}

console.log(largestIntegers(1, 0, 1));
console.log(largestIntegers(0, -10, -20));
console.log(largestIntegers(1000, 510, 440));

//Question 3
function moveLastThreeChars(str) {
    if (str.length < 3)
        return str;

    let lastThreeChars = str.slice(-3);
    let remaining = str.slice(0, -3);
    return lastThreeChars + remaining;
}

console.log(moveLastThreeChars("Python"));
console.log(moveLastThreeChars("JavaScript"));
console.log(moveLastThreeChars("Hi"));

//Question 4
function angleType(a) {
    if (a < 90) {
        return "acute angle";
    } else if (a == 90) {
        return "right angle";
    } else if (a > 90 && a < 180) {
        return "obtuse angle";
    } else if (a == 180) {
        return "straight line";
    }
}

console.log(angleType(47));
console.log(angleType(90));
console.log(angleType(145));
console.log(angleType(180));
