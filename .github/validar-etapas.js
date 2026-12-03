module.exports = {

    validarEtapas
}

/**
 * Las etapas sustituyen al itinerario como agrupación de estudio, pero el
 * itinerario sigue siendo un artefacto válido. Cada grupo vive en una sola
 * etapa y el avatar declara de tres a cinco fases ordenadas que terminan en el
 * examen de la etapa.
 */
function validarEtapas(etapas, grupos){

    let errores = ""

    const grupoPorEtapa = {}

    const ordenes = {}

    for(const etapa_id in etapas){

        const etapa = etapas[etapa_id]

        errores += validarEtapa(etapa, grupos, grupoPorEtapa, ordenes)
    }

    return errores

}

function validarEtapa(etapa, grupos, grupoPorEtapa, ordenes){

    let errores = ""

    if(ordenes[etapa.orden]){

        errores += `La etapa ${etapa.id} repite el orden ${etapa.orden} de ${ordenes[etapa.orden]}\n`
    }
    else{

        ordenes[etapa.orden] = etapa.id
    }

    for(const grupo_id of etapa.iter){

        if(!(grupo_id in grupos)){

            errores += `En la etapa ${etapa.id} => el grupo ${grupo_id} no existe\n`
        }

        if(grupoPorEtapa[grupo_id] && grupoPorEtapa[grupo_id] !== etapa.id){

            errores += `El grupo ${grupo_id} está en las etapas ${grupoPorEtapa[grupo_id]} y ${etapa.id}\n`
        }
        else{

            grupoPorEtapa[grupo_id] = etapa.id
        }
    }

    const fases = etapa.avatar.fases

    if(fases.length < 3 || fases.length > 5){

        errores += `La etapa ${etapa.id} debe tener entre 3 y 5 fases\n`
    }

    for(let indice = 0; indice < fases.length; indice++){

        const fase = fases[indice]

        if(indice > 0 && fase.grupos < fases[indice - 1].grupos){

            errores += `Las fases de la etapa ${etapa.id} deben avanzar en grupos estudiados\n`
        }

        const esUltima = indice === fases.length - 1

        if(esUltima && fase.examen !== true){

            errores += `La última fase de la etapa ${etapa.id} debe exigir el examen\n`
        }

        if(!esUltima && fase.examen === true){

            errores += `Solo la última fase de la etapa ${etapa.id} exige el examen\n`
        }
    }

    if(fases.length && fases[fases.length - 1].grupos !== 1){

        errores += `La última fase de la etapa ${etapa.id} debe exigir todos los grupos\n`
    }

    return errores

}
