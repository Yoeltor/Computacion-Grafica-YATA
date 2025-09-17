interface Vehiculos{
    marca:string;
    motor:number;
    readonly modelo:number; //la variable es de solo lectura
    uso:string;
    activo?:boolean;//Opcional
    propietarios:string[];
}

interface computer{
    marca:string;
    cpu:number;
    modelo:string;
    componentes:string[]
}


const vehiculo : Vehiculos= {
    marca : 'Chevrolet',
    motor : 2000,
    modelo : 2020,
    uso : 'Particular',
    propietarios:['Juan','Ramon']

}

const myPc:computer ={
    marca:'Acer',
    modelo:'Laptop',
    cpu:200,
    componentes:['Ram 16gb','Linux']
}




console.log(vehiculo)


export{};