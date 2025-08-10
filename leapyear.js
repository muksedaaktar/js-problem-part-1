function isLeapyear(year){
    if(year%4==0){
        return true;
    }
    else{
        return false;
    }

}
const isLeap = isLeapyear(2025);
//console.log(isLeap);

function isLeapyear2(year){
    if(year%4===0 && year%100!==0){
        return true;
    }
    else if(year%100===0 && year%400===0){
        return true;
    }
    else{
        return false;
    }
}
const isLeap2 = isLeapyear2(1900);
console.log(isLeap2);