// Captura os elementos
const inputLivro = document.getElementById("inputLivro");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaLivros = document.getElementById("listaLivros");
const contador = document.getElementById("contador");

// Evento de clique no botão
btnAdicionar.addEventListener("click", adicionarLivro);

function adicionarLivro() {
    const nomeLivro = inputLivro.value.trim();

    // Não permitir campo vazio
    if (nomeLivro === "") {
        return;
    }

    // Criar <li> com o nome
    const li = document.createElement("li");
    li.innerText = nomeLivro;

    // Botão excluir
    const btnExcluir = document.createElement("button");
    btnExcluir.innerText = "Excluir";
    btnExcluir.classList.add("excluir");
    btnExcluir.addEventListener("click", () => {
        li.remove();
        atualizarContador();
    });

    // Botão marcar como lido
    const btnLido = document.createElement("button");
    btnLido.innerText = "Lido";
    btnLido.classList.add("lido");
    btnLido.addEventListener("click", () => {
        li.style.textDecoration = "line-through";
        li.style.color = "gray";
    });

    // Inserir botões no <li>
    li.appendChild(btnExcluir);
    li.appendChild(btnLido);

    // Adicionar item na lista
    listaLivros.appendChild(li);

    // Limpar campo
    inputLivro.value = "";

    // Atualizar contador
    atualizarContador();
}

function atualizarContador() {
    const total = listaLivros.getElementsByTagName("li").length;
    contador.innerText = `Total de livros cadastrados: ${total}`;
}
