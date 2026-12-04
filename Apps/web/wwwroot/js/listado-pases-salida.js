function ListadoPases(){
    const self = this;
       const hidNumControl = document.getElementById("hidNumControl");
       this.registros = ko.observableArray([]);




    this.cargarPases = async () => {
         const resp = await fetch("http://localhost:5000/pases-salida/" + hidNumControl.value);
         const formatoFecha = new Intl.DateTimeFormat("es-MX", {year: "numeric", month: "2-digit", day: "2-digit"});
         const formatoHora = new Intl.DateTimeFormat("es-MX", {hour: "2-digit", minute: "2-digit", second: "2-digit"});
         if (resp.ok){
            const data = await resp.json();
            const datosprocesados = data.map(x => {
                return {
                    ...x,
                    fecha: formatoFecha.format(new Date(x.fecha)),
                    hora: formatoHora.format(new Date(x.fecha)),


                }
            })
            self.registros(datosprocesados);
         }
    };

    this.eliminar = async (registro) => {
        if(confirm("¿Desea eliminar el pase de salida con fecha " + registro.fecha + "?")){
            const resp = await fetch("http://localhost:5000/pases-salida/" + registro.idRegistro, {
               "method": "DELETE"
            });

            if(resp.ok){
                self.cargarPases();
            }
        }
    };
}