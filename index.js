console.log("Hello, World!");
console.log(32)
console.log("The value of 32 is:", 32+" hey")
console.log(5>3);
console.log(5+3)
console.log(`Hare Krishna
    This is Gurukulam STW`)

console.log('5' + '3')
console.log('5' - '3')
console.log('5'===5) //strict equality operator
/*
jsjks
abcd
*/

console.log(`This is a text, this is value of 2+3: ${2+3}`)

const name = "Gurukulam STW"
console.log('Hey', name, 'How are you?')


let a = 5
let b = 3
var c=10
console.log(a+b)

a=10
console.log(a+b)
console.log(typeof a)
console.log(typeof name)
a= "Hello"
// name = 123

console.log(c+5)
const arr=[1,2,3,4,5]
console.log(arr)
console.log(arr[1])
// const input=prompt("Enter your name")
// console.log("Your name is:", input)

console.log(typeof arr)

const obj={
    name:{
        first:"Arnab",
        last:"Maiti"
    },
    age: 26,
    school:"XYZ School",
    isStudent: true
}
//New comment
console.log(typeof obj == typeof arr)

const abc=null;
const xyz=undefined;
console.log(abc==xyz)
console.log(xyz)
console.log(obj.name.first)
// console.log(obj.school.name)

console.log('5'!=5)
console.log('5'!==5)
console.log('5'==5||obj.school.name)

if(2>5){
    console.log("Mathematics is wrong")
}
else{
    console.log("This will print")
    const str=''
    // let confusion=500*'abc'
    let confusion=5/0
    console.log(confusion)
    if(str||confusion){
        console.log("Will it print?")
    }
}

const marks={
    math:90,
    phys:75,
    chem:85,
    practical:{
        phys:40
    }
}

let total=marks.math+marks.phys+marks.chem
total+=(marks.practical && marks.practical.phys)||0
console.log(total)

console.log(true==2)
console.log(5+parseInt('4a'))//parse integer, parseFloat....
console.log((0.1+0.2).toFixed(2))
const newChar='Arnab'
console.log(newChar.toLowerCase()=='arnab')