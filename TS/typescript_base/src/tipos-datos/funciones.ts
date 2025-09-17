function addNumbers(a:number, b:number) {
    return a + b
}

function multiplicar(s1:number,s2?:number,base:number=5){
    return s1*base
}

let result:number = addNumbers(5,6)
console.log(result)
console.log(addNumbers(10,100))

export{};