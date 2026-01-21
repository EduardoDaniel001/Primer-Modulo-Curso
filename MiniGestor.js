const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let clientes = [];
let proximoId = 1;

function mostrarMenu() {
    console.log("\n--- GESTOR DE CLIENTES ---");
    console.log("1. Crear cliente");
    console.log("2. Listar clientes");
    console.log("3. Actualizar cliente");
    console.log("4. Eliminar cliente");
    console.log("5. Buscar cliente por nombre");
    console.log("6. Salir");
    rl.question("\nSelecciona una opción: ", manejarOpcion);
}

function manejarOpcion(opcion) {
    switch (opcion) {
        case '1':
            crearCliente();
            break;
        case '2':
            listarClientes();
            break;
        case '3':
            actualizarCliente();
            break;
        case '4':
            eliminarCliente();
            break;
        case '5':
            buscarCliente();
            break;
        case '6':
            console.log("¡Adiós!");
            rl.close();
            break;
        default:
            console.log("Opción no válida.");
            mostrarMenu();
            break;
    }
}

// --- OPERACIONES ---

function crearCliente() {
    rl.question("Nombre del cliente: ", (nombre) => {
        rl.question("Email del cliente: ", (email) => {
            const nuevoCliente = { id: proximoId++, nombre, email };
            clientes.push(nuevoCliente);
            console.log("\n Cliente creado con éxito.");
            mostrarMenu();
        });
    });
}

function listarClientes() {
    console.log("\n--- LISTADO DE CLIENTES ---");
    if (clientes.length === 0) {
        console.log("No hay clientes registrados.");
    } else {
        clientes.forEach(c => {
            console.log(`ID: ${c.id} | Nombre: ${c.nombre} | Email: ${c.email}`);
        });
    }
    mostrarMenu();
}

function actualizarCliente() {
    rl.question("ID del cliente a editar: ", (id) => {
        const cliente = clientes.find(c => c.id === parseInt(id));
        if (cliente) {
            rl.question(`Nuevo nombre (actual: ${cliente.nombre}): `, (nuevoNombre) => {
                rl.question(`Nuevo email (actual: ${cliente.email}): `, (nuevoEmail) => {
                    cliente.nombre = nuevoNombre || cliente.nombre;
                    cliente.email = nuevoEmail || cliente.email;
                    console.log("\n Cliente actualizado.");
                    mostrarMenu();
                });
            });
        } else {
            console.log(" Cliente no encontrado.");
            mostrarMenu();
        }
    });
}

function eliminarCliente() {
    rl.question("ID del cliente a eliminar: ", (id) => {
        const indice = clientes.findIndex(c => c.id === parseInt(id));
        if (indice !== -1) {
            clientes.splice(indice, 1);
            console.log("\n Cliente eliminado.");
        } else {
            console.log(" Cliente no encontrado.");
        }
        mostrarMenu();
    });
}

function buscarCliente() {
    rl.question("\nEscribe el nombre (o parte del nombre) a buscar: ", (termino) => {
        const resultados = clientes.filter(c => 
            c.nombre.toLowerCase().includes(termino.toLowerCase())
        );

        console.log("\n--- RESULTADOS DE BÚSQUEDA ---");
        if (resultados.length === 0) {
            console.log("No se encontraron coincidencias.");
        } else {
            resultados.forEach(c => {
                console.log(`[${c.id}] ${c.nombre} - ${c.email}`);
            });
        }
        mostrarMenu();
    });
}

// Iniciar la aplicación
mostrarMenu();