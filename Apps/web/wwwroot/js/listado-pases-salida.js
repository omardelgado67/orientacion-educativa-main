function ListadoPases(){
    const self = this;
    const hidNumControl = document.getElementById("hidNumControl");

    this.cargarPases = async () => {
        const resp = await fetch("http://localhost:5000/pases-salida/" + hidNumControl.value);
    };
}