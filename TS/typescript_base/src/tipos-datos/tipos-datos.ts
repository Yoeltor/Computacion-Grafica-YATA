let myVariable:string = "miNombre"
let myNumber:number = 500

let multipleData: string|number|boolean
let dataDesition: boolean = true
let arregloHabilidades:string[] = ['Golpear','Correr','Saltar']

let OtherSkillsArray = ['Golpear','Correr','Saltar',false]
let OtherSkillsArrayTwo = ['Golpear','Correr','Saltar',false,120]

//let multipleData: number|"mytag"

let otherVariable: any

multipleData = "miCadena"
multipleData = 250
multipleData = true
otherVariable = false
dataDesition = false
multipleData = "mytag"


console.log("Hello world TS")
console.log(myVariable,myNumber)
console.log(arregloHabilidades)
console.table(arregloHabilidades)
console.log(OtherSkillsArray)
console.table(OtherSkillsArrayTwo)


export{};