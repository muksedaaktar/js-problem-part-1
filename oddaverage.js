function oddAverage(numbers){
    const odd = [];
    for(number of numbers){
     if(number%2==1){
    //  console.log(number);
    odd.push(number) ; 
     }
    }
    //  console.log(odd);
    let sum = 0;
    for(const number of odd){
        sum = sum+number;
    }
    let count = odd.length;
    // console.log(sum, count);
    avg = sum/count;
    return avg;
}
const odds = [1, 15, 20, 3, 7];
const average = oddAverage(odds);
console.log('The average of odd number is=',avg)