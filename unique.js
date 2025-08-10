function noDuplicate(array){
    // console.log(array);
    const unique = [];
    for(const student of array ){
        //  console.log(student);
        if(unique.includes(student)===false){
            unique.push(student);
            // console.log(unique);
        }

    }
     return unique;

}
const students = ['Munna', 'Mina', 'Raju', 'Pakhi', 'Mina', 'Mithu', 'Pakhi'];
const anyPerson = noDuplicate(students);
console.log(anyPerson);