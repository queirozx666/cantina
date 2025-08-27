let carrinho = [];

// Função para adicionar um item ao carrinho
function adicionarAoCarrinho(nome, preco) {
    // Verifica se o item já está no carrinho
    const itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        // Adiciona um novo item
        carrinho.push({ nome, preco, quantidade: 1 });
    }

    alert(`${nome} adicionado ao carrinho!`);
    atualizarCarrinho();
}

// Função para remover um item do carrinho
function removerDoCarrinho(nome) {
    const itemExistente = carrinho.find(item => item.nome === nome);
    
    if (itemExistente.quantidade > 1) {
        itemExistente.quantidade--;
    } else {
        carrinho = carrinho.filter(item => item.nome !== nome);
    }

    atualizarCarrinho();
}

// Função para atualizar a exibição do carrinho na página
function atualizarCarrinho() {
    const listaCarrinho = document.getElementById('lista-carrinho');
    const totalElement = document.getElementById('carrinho-total');
    let total = 0;

    // Limpa a lista antes de renderizar
    listaCarrinho.innerHTML = '';

    carrinho.forEach(item => {
        const li = document.createElement('li');
        li.classList.add('carrinho-item');
        li.innerHTML = `
            <span>${item.nome} (${item.quantidade})</span>
            <span>R$ ${(item.preco * item.quantidade).toFixed(2)}</span>
            <button onclick="removerDoCarrinho('${item.nome}')"> - </button>
        `;
        listaCarrinho.appendChild(li);
        total += item.preco * item.quantidade;
    });

    totalElement.innerText = total.toFixed(2);
}

// Evento para o botão "Limpar Carrinho"
document.querySelector('.limpar-carrinho').addEventListener('click', () => {
    carrinho = [];
    atualizarCarrinho();
    alert('Carrinho limpo!');
});

// Evento para o botão "Ver Carrinho" no header
document.getElementById('toggle-carrinho').addEventListener('click', () => {
    const carrinhoSection = document.getElementById('carrinho');
    carrinhoSection.style.display = carrinhoSection.style.display === 'block' ? 'none' : 'block';
});