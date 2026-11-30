/**
 * ==========================================================
 * RUTAS DE TAREAS
 * ==========================================================
 *
 * Responsabilidades:
 * - Obtener tareas.
 * - Crear tareas.
 * - Actualizar tareas.
 * - Eliminar tareas.
 * - Aplicar autenticación JWT.
 * - Aplicar autorización por roles.
 * ==========================================================
 */

const express = require("express");

const router = express.Router();

const {

    obtenerTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea

} = require(
    "../controllers/tareaController"
);

const {

    verificarToken,
    verificarAdmin

} = require(
    "../middleware/authMiddleware"
);

/**
 * ----------------------------------------------------------
 * OBTENER TAREAS
 * ----------------------------------------------------------
 */

router.get(
    "/",
    verificarToken,
    obtenerTareas
);

/**
 * ----------------------------------------------------------
 * CREAR TAREA
 * ----------------------------------------------------------
 */

router.post(
    "/",
    verificarToken,
    crearTarea
);

/**
 * ----------------------------------------------------------
 * ACTUALIZAR TAREA
 * ----------------------------------------------------------
 */

router.put(
    "/:id",
    verificarToken,
    actualizarTarea
);

/**
 * ----------------------------------------------------------
 * ELIMINAR TAREA
 * ----------------------------------------------------------
 *
 * SOLO ADMINISTRADOR
 * ----------------------------------------------------------
 */

router.delete(
    "/:id",
    verificarToken,
    verificarAdmin,
    eliminarTarea
);

module.exports = router;