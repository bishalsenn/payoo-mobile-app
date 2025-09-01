function sumOfNumbers(numbers) {
            let sum=0;

    for (const number of numbers){
        console.log(number);
        
        sum= sum+number;
        
    }
    return sum;
}
const numbers=[54,62,12,6]
const sum=sumOfNumbers(numbers);
// const sum=sumOfNumbers(numbs)
console.log("total sum",sum);
