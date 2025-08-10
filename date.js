const today = new Date();
console.log(today);
const date = new Date('2050-10-20');
console.log(date);
console.log(date.getMonth());
console.log(date.getDay());


// 
for (var i = 0; i < 5; i++) {
 	 setTimeout(function () {
 	console.log(i);
  }, 100);
}