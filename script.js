//Criação JSON

var json1 = `{
    "id": 1,
    "nome": "Mano",
    "sobrenome": "Curvo",
    "cidade": "Mogi das Cruzes",
    "pais": "Brasil",
    "imagem": "<img src='img/nirvana.jpg' width='200px'>",
    "link": "https://nirvana.com"
}`;

var json2 = `{
    "id": 2,
    "nome": "Samuel",
    "sobrenome": "Henry",
    "cidade": "Mogi das Cruzes",
    "pais": "Brasil",
    "imagem": "<img src='img/soundgarden.jpg' width='200px'>",
    "link": "https://www.soundgardenworld.com/"
}`

var json3 = `{
    "id": 3,
    "nome": "Pablo",
    "sobrenome": "Chagas",
    "cidade": "Mogi das Cruzes",
    "pais": "Brasil",
    "imagem": "<img src='img/Californication' width='200px'>",
    "link": "https://redhotchilipeppers.com/s"
}`

//Converter o texto STRING para JSON
var dados1 = JSON.parse(json1)
var dados2 = JSON.parse(json2)
var dados3 = JSON.parse(json3)

var link1 = `<a href="${dados1.link}">Visite nosso site</a>`;
var link2 = `<a href="${dados2.link}">Visite nosso site</a>`;
var link3 = `<a href="${dados3.link}">Visite nosso site</a>`;

function valor(){
var identificador1 = document.getElementById('valorDigitado').value
var identificador2= document.getElementById('valorDigitado').value
var identificador3 = document.getElementById('valorDigitado').value


if (identificador1 == dados1.id){

    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('nome').innerHTML = dados1.nome
    document.getElementById('sobrenome').innerHTML = dados1.sobrenome
    document.getElementById('cidade').innerHTML = dados1.cidade
    document.getElementById('pais').innerHTML = dados1.pais
    document.getElementById('link').innerHTML = link1
}

if (identificador2 == dados2.id){

    document.getElementById('imagem').innerHTML = dados2.imagem
    document.getElementById('nome').innerHTML = dados2.nome
    document.getElementById('sobrenome').innerHTML = dados2.sobrenome
    document.getElementById('cidade').innerHTML = dados2.cidade
    document.getElementById('pais').innerHTML = dados2.pais
    document.getElementById('link').innerHTML = link2
}

if (identificador3 == dados3.id){

    document.getElementById('imagem').innerHTML = dados3.imagem
    document.getElementById('nome').innerHTML = dados3.nome
    document.getElementById('sobrenome').innerHTML = dados3.sobrenome
    document.getElementById('cidade').innerHTML = dados3.cidade
    document.getElementById('pais').innerHTML = dados3.pais
    document.getElementById('link').innerHTML = link3
}
}



console.log(dados1)
console.log(dados2)
console.log(dados3)