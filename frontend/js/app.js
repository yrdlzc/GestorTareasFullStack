/**
 * ==========================================================
 * SISTEMA DE GESTIÓN DE TAREAS
 * ==========================================================
 */

const formulario =
    document.getElementById(
        "form-tarea"
    );

const contenedorTareas =
    document.getElementById(
        "contenedor-tareas"
    );

const buscador =
    document.getElementById(
        "buscador"
    );

/**
 * ----------------------------------------------------------
 * API EXTERNA - CLIMA
 * ----------------------------------------------------------
 */

async function cargarClima() {

    const clima =
        document.getElementById(
            "clima"
        );

    try {

        const respuesta =
            await fetch(
                "https://api.open-meteo.com/v1/forecast?latitude=21.1743&longitude=-86.8466&current_weather=true"
            );

        const datos =
            await respuesta.json();

        clima.innerHTML = `
            <strong>Temperatura:</strong>
            ${datos.current_weather.temperature} °C
            <br>
            <strong>Velocidad del viento:</strong>
            ${datos.current_weather.windspeed} km/h
        `;

    } catch (error) {

        clima.innerHTML =
            "No fue posible obtener la información climática.";

    }

}

/**
 * ----------------------------------------------------------
 * ACTUALIZAR TAREA
 * ----------------------------------------------------------
 */

async function editarTarea(
    id,
    tituloActual,
    descripcionActual
) {

    const nuevoTitulo =
        prompt(
            "Nuevo título:",
            tituloActual
        );

    if (
        nuevoTitulo === null ||
        nuevoTitulo.trim() === ""
    ) {

        return;

    }

    const nuevaDescripcion =
        prompt(
            "Nueva descripción:",
            descripcionActual
        );

    if (
        nuevaDescripcion === null ||
        nuevaDescripcion.trim() === ""
    ) {

        return;

    }

    try {

        await fetch(
            `/api/tareas/${id}`,
            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body: JSON.stringify({

                    titulo:
                        nuevoTitulo,

                    descripcion:
                        nuevaDescripcion

                })

            }
        );

        cargarTareas();

    } catch (error) {

        alert(
            "Error al actualizar la tarea."
        );

    }

}

/**
 * ----------------------------------------------------------
 * ELIMINAR TAREA
 * ----------------------------------------------------------
 */

async function eliminarTarea(id) {

    const confirmar =
        confirm(
            "¿Desea eliminar esta tarea?"
        );

    if (!confirmar) {

        return;

    }

    try {

        await fetch(
            `/api/tareas/${id}`,
            {

                method: "DELETE"

            }
        );

        cargarTareas();

    } catch (error) {

        alert(
            "Error al eliminar la tarea."
        );

    }

}

/**
 * ----------------------------------------------------------
 * OBTENER TAREAS
 * ----------------------------------------------------------
 */

async function cargarTareas() {

    try {

        const respuesta =
            await fetch(
                "/api/tareas"
            );

        const tareas =
            await respuesta.json();

        contenedorTareas.innerHTML =
            "";

        if (
            !Array.isArray(tareas)
        ) {

            contenedorTareas.innerHTML = `
                <p class="mensaje-carga">
                    Inicie sesión para consultar tareas.
                </p>
            `;

            return;

        }

        if (
            tareas.length === 0
        ) {

            contenedorTareas.innerHTML = `
                <p class="mensaje-carga">
                    No existen tareas registradas.
                </p>
            `;

            return;

        }

        tareas.forEach((tarea) => {

            contenedorTareas.innerHTML += `

                <div
                    class="tarjeta-tarea"
                    data-id="${tarea._id}">

                    <h3>
                        ${tarea.titulo}
                    </h3>

                    <p>
                        ${tarea.descripcion}
                    </p>

                    <div class="acciones-tarea">

                        <button
                            class="btn-editar"
                            onclick="editarTarea(
                                '${tarea._id}',
                                '${tarea.titulo}',
                                '${tarea.descripcion}'
                            )">

                            Editar

                        </button>

                        <button
                            class="btn-eliminar"
                            onclick="eliminarTarea(
                                '${tarea._id}'
                            )">

                            Eliminar

                        </button>

                    </div>

                </div>

            `;

        });

    } catch (error) {

        console.error(
            error
        );

    }

}

/**
 * ----------------------------------------------------------
 * CREAR TAREA
 * ----------------------------------------------------------
 */

formulario.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();

        const titulo =
            document
                .getElementById(
                    "titulo"
                )
                .value
                .trim();

        const descripcion =
            document
                .getElementById(
                    "descripcion"
                )
                .value
                .trim();

        if (
            titulo === "" ||
            descripcion === ""
        ) {

            alert(
                "Todos los campos son obligatorios."
            );

            return;

        }

        try {

            await fetch(
                "/api/tareas",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        titulo,
                        descripcion

                    })

                }
            );

            formulario.reset();

            cargarTareas();

        } catch (error) {

            alert(
                "Error al crear la tarea."
            );

        }

    }
);

/**
 * ----------------------------------------------------------
 * FILTRO DE TAREAS
 * ----------------------------------------------------------
 */

if (buscador) {

    buscador.addEventListener(
        "keyup",
        () => {

            const texto =
                buscador.value.toLowerCase();

            const tarjetas =
                document.querySelectorAll(
                    ".tarjeta-tarea"
                );

            tarjetas.forEach(
                (tarjeta) => {

                    const titulo =
                        tarjeta
                            .querySelector(
                                "h3"
                            )
                            .textContent
                            .toLowerCase();

                    tarjeta.style.display =
                        titulo.includes(
                            texto
                        )
                            ? "block"
                            : "none";

                }
            );

        }
    );

}

/**
 * ----------------------------------------------------------
 * CARGA INICIAL
 * ----------------------------------------------------------
 */

cargarTareas();

cargarClima();