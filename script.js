// Lista de ingredientes
const ingredientes = [
  { nombre: "pan", incluir: true },
  { nombre: "lechuga", incluir: true },
  { nombre: "tomate", incluir: true },
  { nombre: "pollo", incluir: true },
  { nombre: "queso", incluir: false } // descartado
];

// 1. FILTER -> solo dejamos ingredientes válidos
const filtrados = ingredientes.filter(item => item.incluir);

console.log("Filtrados:", filtrados);

// 2. MAP -> transformamos/preparamos ingredientes
const preparados = filtrados.map(item => {
  switch (item.nombre) {
    case "pan":
      return "pan rebanado";
    case "lechuga":
      return "lechuga lavada";
    case "tomate":
      return "tomate cortado";
    case "pollo":
      return "pollo en tiras";
    default:
      return item.nombre;
  }
});

console.log("Preparados:", preparados);

// 3. REDUCE -> combinamos todo en un sándwich
const sandwich = preparados.reduce((resultado, ingrediente) => {
  return resultado + " + " + ingrediente;
}, "Sándwich:");

console.log(sandwich);
