let carrinho = JSON.parse(localStorage.getItem("carrinho")) || []


function salvarCarrinho(){

localStorage.setItem("carrinho", JSON.stringify(carrinho))

}


function adicionar(nome,preco){

let item = carrinho.find(p=>p.nome===nome)

if(item){

item.quantidade++

}else{

carrinho.push({
nome:nome,
preco:preco,
quantidade:1
})

}

salvarCarrinho()
atualizarCarrinho()

}


function remover(nome){

carrinho = carrinho.filter(p=>p.nome!==nome)

salvarCarrinho()
atualizarCarrinho()

}


function atualizarCarrinho(){

let lista = document.getElementById("listaCarrinho")

lista.innerHTML=""

let total = 0

carrinho.forEach(item=>{

let li = document.createElement("li")

li.innerHTML = `
${item.nome}

<br>

<button onclick="diminuir('${item.nome}')">➖</button>

${item.quantidade}

<button onclick="aumentar('${item.nome}')">➕</button>

<br>

R$ ${item.preco * item.quantidade}
`

lista.appendChild(li)

total += item.preco * item.quantidade

})

document.getElementById("total").innerText = total

}


function aumentar(nome){

let item = carrinho.find(p=>p.nome===nome)

item.quantidade++

salvarCarrinho()
atualizarCarrinho()

}


function diminuir(nome){

let item = carrinho.find(p=>p.nome===nome)

if(item.quantidade > 1){

item.quantidade--

}else{

remover(nome)
return

}

salvarCarrinho()
atualizarCarrinho()

}


function enviarPedido(){

let mensagem="Olá, quero pedir:%0A"

let total=0

carrinho.forEach(item=>{

mensagem += `${item.nome} x${item.quantidade}%0A`

total += item.preco * item.quantidade

})

mensagem += `%0ATotal: R$${total}`

window.open(
"https://wa.me/5581999999999?text="+mensagem
)

}


function mostrarCategoria(id){

let categorias = document.querySelectorAll(".categoria")

categorias.forEach(categoria => {
categoria.style.display = "none"
})

document.getElementById(id).style.display = "flex"

}

mostrarCategoria("pizzas")

function atualizarCarrinho(){

let lista = document.getElementById("listaCarrinho")

lista.innerHTML=""

let total = 0
let quantidadeTotal = 0

carrinho.forEach(item=>{

let li = document.createElement("li")

li.innerHTML = `
${item.nome}

<br>

<button onclick="diminuir('${item.nome}')">➖</button>

${item.quantidade}

<button onclick="aumentar('${item.nome}')">➕</button>

<br>

R$ ${item.preco * item.quantidade}
`

lista.appendChild(li)

total += item.preco * item.quantidade
quantidadeTotal += item.quantidade

})

document.getElementById("total").innerText = total
document.getElementById("contador").innerText = quantidadeTotal

}

mostrarCategoria("pizzas")

function verImagem(src){

let fundo = document.createElement("div")

fundo.style.position = "fixed"
fundo.style.top = "0"
fundo.style.left = "0"
fundo.style.width = "100%"
fundo.style.height = "100%"
fundo.style.background = "rgba(0,0,0,0.8)"
fundo.style.display = "flex"
fundo.style.justifyContent = "center"
fundo.style.alignItems = "center"

let img = document.createElement("img")

img.src = src
img.style.width = "300px"
img.style.borderRadius = "10px"

fundo.appendChild(img)

document.body.appendChild(fundo)

fundo.onclick = () => fundo.remove()

}

