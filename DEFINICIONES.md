# DEFINICIONES.md

Las definiciones contenidas en este fichero son **absolutas** y **no pueden ser cambiadas** salvo por lo expresamente establecido en la `CONSTITUCION.md`.

## 1. Kanji

Un kanji es el **principal elemento de estudio** de este repositorio.

**Estructura:**
- `id`: el propio kanji (ej: 愛)
- `clave`: clave única
- `historia`: historia/etimología
- `solo_componente`: booleano que indica si el kanji es un solo componente
- `componentes`: array de claves de kanjis que forman parte de este kanji
- `como_componente`: array de strings en formato '<compuesto>,<clave_alternativa>' muestra el kanji con aspecto o significado diferente. 

**Normas de almacenamiento y nomenclatura (obligatorias):**
- Solo se pueden definir como ficheros en la carpeta `data/` situada en la raíz del repositorio.
- Nomenclatura exacta: `id, clave.yml`
- Cada fichero **debe cumplir estrictamente** el esquema `schemas/kanji.schema.json`

## 2. Solo Componente

Un solo componente es como un kanji, comparte toda su estructura, **salvo que no existe realmente** en la lengua japonesa.

Se utiliza como **andamio pedagógico** para la construcción de historias.

Sigue **exactamente** las mismas normas de almacenamiento y nomenclatura que el Kanji (ver sección 1).

**Límites:**
- Un mismo carácter puede tener **dos fichas**: la del kanji y la del componente (ver ADR 0010).
- «Solo componente» es una propiedad del **carácter**, no de la ficha: el carácter es solo componente **si todas sus fichas** lo declaran así. Basta una ficha con `solo_componente: 0` para que exista en la lengua y pueda tener lexicon.

## 3. Grupo

Un grupo es una estructura que engloba kanji unidos por algún criterio semántico. Un grupo **solo puede estar hecho de kanji**.

**Estructura:**
- `id` (único en todo el sistema)
- `nombre` (único también)
- `descripción`
- `integrantes` (conjunto de kanji)
- `auxiliares` (array de objetos con `id` y `para`)

**Validación semántica (obligatoria):**
- Ningún kanji puede pertenecer a dos grupos (independientemente de si es principal o auxiliar).
- Ningún kanji puede aparecer más de una vez dentro del mismo grupo.

**Almacenamiento:**
- Carpeta: `meta-data/grupos/`
- Nomenclatura: `id.yml`
- Esquema: `schemas/grupo.schema.json`

## 4. Itinerario

Un itinerario es una agrupación ordenada de grupos de kanji. El orden **es relevante**.

**Estructura:**
- `id` (único en todo el sistema)
- `nombre` (único también)
- `descripción`
- `iter` (array ordenado con los ids de los grupos)

**Validación semántica (obligatoria):**
- Ningún grupo puede pertenecer a más de un iter.

**Almacenamiento:**
- Carpeta: `meta-data/itinerarios/`
- Nomenclatura: `<id del grupo>.yaml`
- Esquema: `schemas/itinerario.schema.json`

## 5. Paquete

Es una agrupación de artefactos del mismo tipo que expresan una parte de la base de conocimiento del proyecto. 

Cada paquete está gobernado por un RULES.md que es **OBLIGATORIO** seguir siempre respetando las normas de esta `DEFINICIONES.md` y la `CONSTITUCION.md`.

**Listado de paquetes:**
- `data/`: contiene los kanji y solo componentes.
- `meta-data/grupos/`: contiene los grupos de kanji.
- `meta-data/itinerarios/`: contiene los itinerarios de grupos de kanji
- `lexicon/lexicon/`: contiene los lexicones.

## 6. Lexicon

Un lexicon es la **familia de palabras que comparten un kanji concreto**. Su propósito es ayudar al estudiante en el reconocimiento de palabras y en su aprendizaje.

**Estructura:**
- `id`: el carácter del kanji al que pertenece la familia.
- `palabras`: array ordenado con un mínimo de dos entradas. Cada entrada lleva:
  - `palabra`: la forma escrita, que **debe contener** el carácter `id`.
  - `lectura`: la lectura de la palabra entera, en kana.
  - `tipo_lectura`: `on` o `kun`.
  - `significado`: el significado, en castellano.
  - `mascara`: el reparto de la lectura entre los caracteres de la palabra.
  - `frase`: frase de ejemplo en japonés, con el carácter `id` marcado como Referencia.
  - `traduccion`: la traducción de la frase, en castellano.

**Validación obligatoria:**
- El `id` existe en `data/` y no es un solo componente.
- Ninguna palabra se repite dentro del mismo lexicon.
- Toda Referencia de la `frase` lleva un solo carácter y ese carácter existe en `data/`.

**Almacenamiento:**
- Carpeta: `lexicon/lexicon/`
- Nomenclatura: `<id>.yaml`
- Esquema: `schemas/lexicon.schema.json`
- Las excepciones de reparto de lectura se guardan en `lexicon/excepciones/` y se publican como artefacto propio (`kanji.eoi/lexicon-excepciones`); no son un campo del lexicon.

**Límites:**
- Un lexicon pertenece al **carácter**, no a la clave: si un kanji está estudiado bajo dos claves distintas, las dos comparten un solo lexicon.
- Un solo componente no puede tener lexicon, porque no existe en la lengua japonesa.
- Una forma escrita ocupa **una sola fila**: si el diccionario la trae con varias lecturas, se conserva la de uso más frecuente y la forma no se repite dentro del lexicon.
- Un lexicon convive con los `ejemplos` de los grupos yomi sin referenciarse mutuamente.

## 7. Etapa

Una etapa es una agrupación ordenada de grupos de kanji que funciona como unidad de
estudio y de ritmo de la clase. Sustituye al Itinerario como agrupación de estudio en la
aplicación; el Itinerario sigue existiendo como artefacto de datos.

**Estructura:**
- `id` (único en todo el sistema)
- `nombre` (único también)
- `descripción`
- `orden` (entero positivo, único; fija la secuencia de estudio)
- `iter` (array ordenado con los ids de los grupos)
- `avatar` (objeto con `animal` y `fases`)

**Validación semántica (obligatoria):**
- Ningún grupo puede pertenecer a más de una etapa.
- Dos etapas no pueden compartir `orden`.
- Las fases del avatar son de tres a cinco, avanzan en grupos estudiados y la última exige
  superar el examen de la etapa.

**Almacenamiento:**
- Carpeta: `meta-data/etapas/`
- Nomenclatura: `<id>.yaml`
- Esquema: `schemas/etapa.schema.json`

**Fase**:
Cada una de las formas del avatar de una etapa. Su `grupos` es la fracción de grupos de la
etapa que el alumno debe haber marcado como estudiados para alcanzarla; la última añade
`examen: true`. El avatar es de cada alumno: la clase comparte la etapa, no el avatar.


---

*Single Source of Truth*
