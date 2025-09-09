export const Peticion = async(url, metodo, DataSave = "", archivos = false) => {

    let cargando = true;

    let opciones = {
        method: "GET"
    };

    if (metodo == "GET" || metodo == "DELETE") {
        opciones = {
            method: metodo
        };
    }

    if (metodo == "POST" || metodo == "PUT") {
        let body = "";

        if(archivos){
            opciones = {
                method: metodo,
                body: DataSave
            };
        }
        else{
            opciones = {
                method: metodo,
                body: JSON.stringify(DataSave),
                headers: {
                    "Content-type": "application/json"
                }
            };
        }
    }

    const peticion = await fetch(url, opciones);
    const datos = await peticion.json();
    
    cargando = false;

    return {
        datos,
        cargando
    }
}
