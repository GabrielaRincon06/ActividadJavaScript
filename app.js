const botonCargar = document.getElementById('btnCargar');
const contenedor = document.getElementById('contenedorProductos');
const estado = document.getElementById('estado');
const errorDiv = document.getElementById('error');
const log = document.getElementById('log');


async function cargarProductos() {
    contenedor.innerHTML = "";
    botonCargar.disabled = true;

    estado.style.display = "block";
    estado.style.marginTop = "20px";
    estado.textContent = "Cargando Productos...";

    try {
        const respuesta = await fetch('./datos.json');

        if (!respuesta.ok) {
            throw new Error(`error al cargar el archivo:(${respuesta.status})`);

        }

        const productos = await respuesta.json();

        if (!Array.isArray(productos) || productos.length === 0) {
            throw new Error("Error en el formato o No hay productos en el archivo.");
    
        }

        console.log(productos);

        productos.forEach(producto => {
            const tarjeta = document.createElement('div');
            tarjeta.className = "tarjeta";

            const colorCantProducto = 
            producto.stock > 10 ? 'stock-alto' : 
            producto.stock > 0 ? 'stock-medio' :
            'stock-bajo'
            ;

            tarjeta.innerHTML = `
                <div class = "info">
                    <h3>${producto.nombre}</h3>
                    <div class = "stock ${colorCantProducto}"> 
                        Stock: ${producto.stock} unidades   
                    </div>
                    <div class = "precio"> 
                        precio: ${producto.precio}
                    </div>  
                    <div class = "categoria">
                        Categoría: ${producto.categoria}
                    </div>
                    <div> Descripción: ${producto.descripcion} </div>
                </div>`;

            contenedor.appendChild(tarjeta);
            
        });

        estado.textContent = `Mostrando ${productos.length} productos.`;

    }catch (error) {
        console.log("Error al cargar los productos:"+ error);
        errorDiv.textContent = `No fue posible cargar la lista: ${error.message}`;
        errorDiv.classList.remove("oculto"); ;


    }finally {
        botonCargar.disabled = false;
    }
}
function mostrarLog(mensaje) {
    log.textContent = `${mensaje} | ${new Date().toLocaleTimeString()}`;

};

document.getElementById('demo-getId').addEventListener('click',() => {
    const titulo = document.getElementById('titulo');
    titulo.style.color = '#ee3ac4';
    mostrarLog("uso de getElementById() para cambiar el color del titulo");

});
