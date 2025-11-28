window.alert("Ola")
let nome = window.prompt('Qual seu nome?');

let h1 = document.createElement('h1');

h1.textContent = `Prazer te conhecer ${nome}`;

document.body.appendChild(h1)
