# Entrenamiento de primeros auxilios en campo

Cuestionario corto de práctica (hemorragia, atragantamiento, quemadura, RCP
y fractura) con nota, nivel y temas a repasar, más un registro de prácticas.

## Problema que resuelve

Hacer el cuestionario sin corrección no dice qué reforzar. Aquí cada
respuesta se evalúa al momento: aciertos, nota sobre 100, nivel
(apto / reforzar / repetir práctica) y la lista exacta de temas fallados.
El registro guarda nombre, fecha, nota y temas por alumno.

## Cómo ejecutar

```bash
node app.js
node test.js
```

Sin dependencias. `app.js` exporta `preguntas`, `evaluar` y
`registrarPractica`.

## Ejemplo

Con 4 de 5 aciertos la nota es 80 (apto) y el tema a repasar es `fractura`.

## Nota

Proyecto de práctica de Carlos Destrades (nonenine6534), serie de 70 repos.
Material educativo básico: no sustituye formación sanitaria ni protocolos
oficiales de emergencias.
