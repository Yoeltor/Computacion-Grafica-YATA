interface Vehiculo{
    marca:string;
    modelo:number;
    velocidad:number;
    mostrarCar: ()=> void;
}

const fillGasoline = (vehiculo:Vehiculo,incrementarVel:number)=>{
    vehiculo.velocidad+=incrementarVel
}

const chevy:Vehiculo={
    marca:'Chevrolet',
    modelo : 2020,
    velocidad : 1600,
    mostrarCar(){
        console.log(`primer vehiculo ${this.velocidad}`)
    }
}

fillGasoline(chevy,100)
console.log(fillGasoline)

export{ };