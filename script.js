//Loops

// For Loop (Basic)
// // /// 1. Write for (){}
// //  // 2. Write initializer (let i=0;)
// // /// 3. Write our condition (let i=0; i < 10)
// // /// 4. Wite the afterthought (let i = 0; 1 < 10; i++)
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


//Count down from 10 to 1

for (let i = 10; i >= 1; i--) {
    console.log(i)
}


//Output odd numbers from 1 to 10
for (let i = 1; i <= 10; i += 2) {
    console.log(i)

}

//Output even from 1 to 10
for (let i = 2; i <= 10; i += 2) {
    console.log(i)
}


//Output multiplies of 3, starting at 6 and ending at 60
for (let i = 6; i <= 60; i += 3) {
    console.log(i)
}

// Output an increasing number of # symbols, from 1 to 7 as shown
for (let i = 0; i <= 7; i++) {
    console.log("#".repeat(i));
}

// Anytime you have a long if else, always start with the most specific conditions

// Now, write a for loop that iterates from 1 to 20. The loop should:
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 !== 0 && i % 3 !== 0)
//         console.log(`${i} is prime`)
// } else if (i % 2 == 0) {
//     console.log(`${i}is even`)
// } else {console.log(`${i} is odd)}
// Print “prime” for all prime numbers.
// Print “even” for all even numbers.
// Print “odd” for all odd numbers.
// Treat 2 as an even number and 1 & 3 as odd, rather than prime.



//Looping through Iteration

// const str = "hello world"
// .length is a property that every string has, returns a number of the lengt of character
// console.log(str.length)
// for(let i=0;i<str.length;i++){
//     console.log(str[i]);
// }


// For In loop - allow us to loop over an iterable(string, array, object)
// declare an arbitrary variable that represens the index number
// IN= index number
// for (let char in str){
//     console.log(str[char])
// }


// For Of Loops - allows us to loop over an iterable(string, array, object)
// declare an arbitrary variable that will directly reflect the VALUE at hat index number
// of = Value of he index
// for(let letter of str){
//     console.log(letter);
// }

// for (let letter of str) {
//     if (letter == "l") { continue; }
//     console.log(letter)
// }


// for (let i = 1; i <= 100; i++) {
//     if(i%3===0 && i%5===0){
//         console.log(`FizzBuzz`);
//     } else if(i%5===0){
//         console.log("Buzz")
//     } else if(i%3===0){
//         console.log("Fizz")
//     } else{
//         console.log(i);
//     }
// }


// const str = "ID, Name, Occupation, Age\n42, Bruce, Knight,41\n57, Bob, Fry Cook, 19\n63, Blaine, Quiz Master, 58\n98, Bill, Doctor’s Assistant, 26";

const str = "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232";

for (let i = 0; i<str.length; i++){
    console.log(str[i]);

    }

    const rows = str.split('\n');

    for(let i=0;i<rows.length;i++){
        console.log(`Row ${i+1}:${rows[i]}`);

}

