function evenaverage(numbers){
    // console.log(numbers);
    const even = [];
    for(const num of numbers){
        // console.log(num);
        if(num%2==0){
            // console.log(num);
            even.push(num);
            
        }
    }
     // console.log(even);
     let sum=0;
     for(num of even){
        sum=sum+num;  
     }
     let count = even.length;
    //  console.log(sum, count);
     avg = sum/count;
     return avg;
  

}
const numbers = [2, 5, 4, 78, 12, 31, 45];
const average = evenaverage(numbers);
console.log('The sum of even number is =', avg);