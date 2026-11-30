/**
 * ==========================================================
 * MIDDLEWARE JWT Y AUTORIZACIÓN
 * ==========================================================
 */

const jwt = require("jsonwebtoken");

/**
 * ----------------------------------------------------------
 * VERIFICAR TOKEN
 * ----------------------------------------------------------
 */

const verificarToken = (
    req,
    res,
    next
) => {

    try {

        const authHeader =
            req.headers.authorization;

        if (!authHeader) {

            return res.status(401).json({

                mensaje:
                    "Acceso denegado. Token requerido."

            });

        }

        const token =
            authHeader.replace(
                "Bearer ",
                ""
            );

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        req.usuario =
            decoded;

        next();

    } catch (error) {

        return res.status(401).json({

            mensaje:
                "Token inválido."

        });

    }

};

/**
 * ----------------------------------------------------------
 * SOLO ADMINISTRADOR
 * ----------------------------------------------------------
 */

const verificarAdmin = (
    req,
    res,
    next
) => {

    if (
        req.usuario.rol !==
        "admin"
    ) {

        return res.status(403).json({

            mensaje:
                "Acceso restringido únicamente a administradores."

        });

    }

    next();

};

module.exports = {

    verificarToken,

    verificarAdmin

};