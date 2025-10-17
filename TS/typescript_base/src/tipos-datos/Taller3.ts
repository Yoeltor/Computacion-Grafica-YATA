//  Parte 1.
//      1
interface Direccion{
    calle:string;
    ciudad:string;
    pais:string;
}

interface Estudiante{
    nombre:string;
    edad:number;
    curso:string;
    direccion:Direccion;
    mostrarInfo():string;
}



const estudiante:Estudiante = {
    nombre: 'Juan',
    edad: 22,
    curso: 'Matematicas',
    direccion: {
        calle:'Av. Siempre Viva',
        ciudad: 'Bogota',
        pais:'Colombia'
    },
    mostrarInfo() {
        return `${this.nombre} estudia ${this.curso} en
        ${this.direccion.ciudad}`;
    }
};

console.log(estudiante.mostrarInfo());


//  2.
interface myCompu{
    id:number;
    nombre:string;
    precio:number;
    stock:number;
    mostrarDetalle():string;
}

const producto:myCompu = {
    id:1,
    nombre:'Laptop',
    precio:3500,
    stock:10,
    mostrarDetalle(){
        return `${this.nombre} cuesta $${this.precio} y hay ${this.stock}
        unidades disponibles`;
    }
};

console.log(producto.mostrarDetalle());


//  3.
interface Movie{
    titulo:string;
    director:string;
    duracion:number;
    genero:string;
    reproducir():string;
}



const pelicula:Movie = {
    titulo: 'Avengers: Endgame',
    director: 'Anthony y Joe Russo',
    duracion: 181,
    genero: 'Acción',
    reproducir() {
        return `Reproduciendo: ${this.titulo} - Dirigida por
        ${this.director}`;
    }
};

console.log(pelicula.reproducir());


//  4.
interface Vehicule{
    marca:string;
    modelo:string;
    anio:number;
    encender():string;
}

const vehiculo:Vehicule = {
    marca: 'Toyota',
    modelo: 'Corolla',
    anio: 2022,
    encender() {
        return `${this.marca} ${this.modelo} está encendido`;
    }
};

console.log(vehiculo.encender());


//  5.
interface User{
    username:string;
    password:string;
    roles:string[];
    login():string;
}

const usuario:User = {
    username: 'admin01',
    password: '123456',
    roles: ['admin', 'editor'],
    login() {
        return `Usuario ${this.username} ha iniciado sesión con roles:
        ${this.roles.join(', ')}`;
    }
};
console.log(usuario.login());


//Parte 2
let myValue: number | string | boolean = 10;
console.log("myValue:", myValue);

let myBoolean: boolean = true;
console.log("myBoolean:", myBoolean);

let healthPoints: number = 150;
console.log("healthPoints:", healthPoints)

let otherMultipleDataType: number | boolean | "myTag" = "myTag";
console.log("otherMultipleDataType:", otherMultipleDataType);

let myVar;
myVar = 123;
myVar = true;
myVar = "texto";
myVar = {};
console.log("myVar:", myVar);

const myConstant: number=5;
console.log("myConstant:", myConstant);

let inferedDataType:string|number = "Texto inicial";
inferedDataType = 123;
console.log("inferedDataType:", inferedDataType);

const isActive: boolean = true;
console.log("isActive:", isActive);

let mixed: number | string | boolean = true;
console.log("mixed:", mixed);

let whileVar: string = "Hola";
console.log("whileVar:", whileVar)

let myNumber: number = 10;
console.log("myNumber:", myNumber);

let numeros: number[] = [1, 2, 3];
console.log("numeros:", numeros);

let tupla: [string, number] = ["Hola", 5];
console.log("tupla:", tupla);

let otraTupla: [string, boolean] = ["Hola", true];
console.log("otraTupla:", otraTupla);

let texto: string | null = "Hola mundo";
texto = null;
console.log("texto:", texto);

let color: "rojo" | "verde" | "azul" = "rojo";
console.log("color:", color);

let valor: any = "Hola";
console.log("valor.toUpperCase():", valor.toUpperCase());

let version: number = 1.0;
version = 2.0;
console.log("version:", version);

let persona: { nombre: string; apellido?: string } = { nombre: "Ana" };
persona.apellido = "Ruiz";
console.log("persona:", persona);

let edad: number | undefined = undefined;
console.log("edad:", edad);
