// Entrenamiento de primeros auxilios en campo: cuestionario y registro.
// Preguntas básicas de práctica (no sustituye formación sanitaria real).
const preguntas=[
 {tema:"hemorragia",texto:"Ante una hemorragia externa, ¿primer paso?",
  opciones:["Presión directa sobre la herida","Dar agua","Aplicar hielo"],correcta:0},
 {tema:"atragantamiento",texto:"Persona que se atraganta y no puede toser ni hablar:",
  opciones:["Esperar","Maniobra de Heimlich / golpes en la espalda","Acostarla boca arriba"],correcta:1},
 {tema:"quemadura",texto:"Quemadura leve reciente, ¿qué se hace primero?",
  opciones:["Pasta de dientes","Enfriar con agua corriente","Romper las ampollas"],correcta:1},
 {tema:"rcp",texto:"Persona inconsciente que no respira normalmente:",
  opciones:["Llamar a emergencias e iniciar RCP","Darle café","Moverla a la sombra y esperar"],correcta:0},
 {tema:"fractura",texto:"Sospecha de fractura en un brazo:",
  opciones:["Enderezar el hueso","Inmovilizar sin mover la zona","Aplicar calor"],correcta:1},
];
function evaluar(preguntas,respuestas){
  if(respuestas.length!==preguntas.length)throw new Error("faltan respuestas");
  let aciertos=0;const repasar=[];
  preguntas.forEach((p,i)=>{
    if(respuestas[i]===p.correcta)aciertos++;else repasar.push(p.tema);
  });
  const nota=Math.round(100*aciertos/preguntas.length);
  return {aciertos,total:preguntas.length,nota,
          nivel:nota>=80?"apto":nota>=50?"reforzar":"repetir práctica",repasar};
}
function registrarPractica(registro,nombre,resultado,fecha){
  registro.push({nombre,fecha,nota:resultado.nota,repasar:[...resultado.repasar]});
  return registro;
}
if(require.main===module){
  const respuestas=[0,1,1,0,0]; // última mal a propósito
  const r=evaluar(preguntas,respuestas);
  console.log(r);
  console.log(registrarPractica([],"Alumno de ejemplo",r,"2026-12-29"));
}
module.exports={preguntas,evaluar,registrarPractica};
