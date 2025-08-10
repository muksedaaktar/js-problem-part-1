function inchTofeet(inch){
    const feet = inch/12;
    return feet;

}
const myHieght = inchTofeet(73);

// console.log(myHieght.toFixed(2));

// **********/
function inchTofeet2(inch){
    const feetFraction = inch/12;
    const feetNumer = parseInt(feetFraction);
    const inchRemaining = inch%12;
    const result = feetNumer + ' fit ' + inchRemaining + ' inch ';
    return result;

}
const myHeight2 = inchTofeet2(73);
// console.log(myHeight2);

// ***********//

function mileTokilo(mile){
    const kilo = mile*1.61;
    return kilo;

}
const road = mileTokilo(5);
// console.log(road);

// *********//
function kiloTomile(kilo){
    const mile = kilo*0.62;
    return mile;

}
const road2 = kiloTomile(5);
console.log(road2);

