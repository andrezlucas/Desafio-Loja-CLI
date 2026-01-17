const readline = require('readline-sync');

const TIPOS = {
    CAMISETA: "Camiseta",
    CALCA: "Calça",
    VESTIDO: "Vestido",
    SAIA: "Saia",
    JAQUETA: "Jaqueta",
    CUECA: "Cueca",
    CALCINHA: "Calcinha"
};

const GENEROS = {
    MASCULINO: "Masculino",
    FEMININO: "Feminino",
    UNISSEX: "Unissex"
};

const estoque = [
    { id: 1, nome: "Camiseta Básica Branca", preco: 50.00, tipo: TIPOS.CAMISETA, genero: GENEROS.MASCULINO },
    { id: 2, nome: "Camiseta Estampada Colorida", preco: 70.00, tipo: TIPOS.CAMISETA, genero: GENEROS.UNISSEX },
    { id: 3, nome: "Calça Jeans Slim", preco: 120.00, tipo: TIPOS.CALCA, genero: GENEROS.MASCULINO },
    { id: 4, nome: "Calça Pantalona", preco: 140.00, tipo: TIPOS.CALCA, genero: GENEROS.FEMININO },
    { id: 5, nome: "Vestido Floral", preco: 150.00, tipo: TIPOS.VESTIDO, genero: GENEROS.FEMININO },
    { id: 6, nome: "Vestido Preto Elegante", preco: 180.00, tipo: TIPOS.VESTIDO, genero: GENEROS.FEMININO },
    { id: 7, nome: "Saia Curta Jeans", preco: 80.00, tipo: TIPOS.SAIA, genero: GENEROS.FEMININO },
    { id: 8, nome: "Jaqueta Jeans Azul", preco: 200.00, tipo: TIPOS.JAQUETA, genero: GENEROS.UNISSEX },
    { id: 9, nome: "Cueca Boxer", preco: 30.00, tipo: TIPOS.CUECA, genero: GENEROS.MASCULINO },
    { id: 10, nome: "Calcinha Rendada", preco: 35.00, tipo: TIPOS.CALCINHA, genero: GENEROS.FEMININO }
];

let carrinho = [];
let clienteCadastrado = false;

const logo = `  
             █            
            █ █             

  ██████  ███████      ██       █████  
 ██       ██                   ██   ██ 
 ██       █████        ██      ███████ 
 ██       ██           ██      ██   ██ 
  ██████  ███████      ██      ██   ██`;

function formatarValor(valor) {
    return valor.toFixed(2).replace('.', ',');
}

function pause(msg = "Digite X para voltar ao menu: ") {
    const r = readline.question(msg);
    return r.trim().toLowerCase() === 'x';
}

// ------------------- FUNÇÃO DE PAGAMENTO -------------------
function formasDePagamento(valorDaCompra) {
    if (isNaN(valorDaCompra) || valorDaCompra <= 0) {
        console.log("Valor inválido!");
        return;
    }

    console.log(`Qual sua forma de Pagamento?
    1 - Dinheiro
    2 - Cartão
    3 - PIX 
    `);

    let forma = Number(readline.question(": "));

    switch (forma) {
        case 1:
            let valorPago;
            do {
                valorPago = Number(
                    readline.question("Digite o valor em dinheiro: R$ ").replace(',', '.')
                );

                if (isNaN(valorPago) || valorPago <= 0) {
                    console.log("Valor inválido! Tente novamente.");
                    valorPago = 0; 
                } else if (valorPago < valorDaCompra) {
                    console.log("Valor insuficiente! Digite novamente.");
                    valorPago = 0;
                }
            } while (valorPago < valorDaCompra);

            if (valorPago > valorDaCompra) {
                console.log("Troco: R$" + formatarValor(valorPago - valorDaCompra));
            }

            console.log(`Parabéns! Compra no valor de R$${formatarValor(valorDaCompra)} efetuada com sucesso!`);
            break;

        case 2:
            console.log("Insira seu cartão");
            console.log(`Escolha uma opção:
    1 - Débito
    2 - Crédito
    `);
            let cartao = Number(readline.question(": "));

            if (cartao === 1) {
                console.log(`Valor de R$${formatarValor(valorDaCompra)} debitado da conta com sucesso!`);
            } else if (cartao === 2) {
                console.log("Em quantas vezes deseja parcelar?");
                let parcelas = Number(readline.question(": "));
                if (isNaN(parcelas) || parcelas < 1) {
                    console.log("Número de parcelas inválido!");
                    break;
                }
                console.log(`Sua compra parcelada em ${parcelas}x de R$${formatarValor(valorDaCompra / parcelas)} foi efetuada com sucesso!`);
            } else {
                console.log("Opção inválida");
            }
            break;

        case 3:
            console.log(`Pix no valor de R$${formatarValor(valorDaCompra)} realizado com sucesso!`);
            break;

        default:
            console.log("Opção Inválida");
    }
}

// -----------------------------------------------------------

function menuPrincipal() {
    console.clear();
    console.log(logo);
    console.log("\n=== Cê i A - Loja de Roupas ===");
    console.log("1. Ver Estoque");
    console.log("2. Filtrar por Tipo de Roupa");
    console.log("3. Filtrar por Gênero");
    console.log("4. Adicionar Item ao Carrinho");
    console.log("5. Ver Carrinho");
    console.log("6. Finalizar Compra");
    console.log("7. Cadastrar Cliente (ganha 25% de desconto)");
    console.log("8. Sair");
    console.log("\n===========================");

    const opcao = readline.question("Escolha uma opção: ").trim();

    switch (opcao) {
        case "1": listarEstoque(); break;
        case "2": filtrarPorTipo(); break;
        case "3": filtrarPorGenero(); break;
        case "4": adicionarCarrinho(); break;
        case "5": verCarrinho(); break;
        case "6": finalizarCompra(); break;
        case "7": cadastrarCliente(); break;
        case "8": sair(); return;
        default:
            console.log("Opção inválida!");
            pause();
    }
    menuPrincipal();
}

function listarEstoque() {
    console.clear();
    console.log("\n=== Estoque ===");
    estoque.forEach(item => {
        console.log(`${item.id}. ${item.nome} - R$ ${formatarValor(item.preco)} [${item.tipo} - ${item.genero}]`);
    });
    pause();
}

function filtrarPorTipo() {
    console.clear();
    console.log("\nTipos disponíveis:");
    const tipos = Object.values(TIPOS);
    tipos.forEach((tipo, i) => console.log(`${i + 1}. ${tipo}`));

    const num = parseInt(readline.question("Escolha um tipo pelo número: ").trim(), 10);
    const tipoEscolhido = tipos[num - 1];

    if (!tipoEscolhido) {
        console.log("Tipo inválido!");
        pause();
        return;
    }

    console.log(`\n=== Estoque - Tipo: ${tipoEscolhido} ===`);
    const filtrados = estoque.filter(item => item.tipo === tipoEscolhido);
    if (filtrados.length === 0) {
        console.log("Nenhum item encontrado desse tipo.");
    } else {
        filtrados.forEach(item => {
            console.log(`${item.id}. ${item.nome} - R$ ${formatarValor(item.preco)} [${item.genero}]`);
        });
    }
    pause();
}

function filtrarPorGenero() {
    console.clear();
    console.log("\nGêneros disponíveis:");
    const generos = Object.values(GENEROS);
    generos.forEach((genero, index) => {
        console.log(`${index + 1}. ${genero}`);
    });

    const num = parseInt(readline.question("Escolha um gênero pelo número: ").trim(), 10);
    const generoEscolhido = generos[num - 1];

    if (!generoEscolhido) {
        console.log("Gênero inválido!");
        pause();
        return;
    }

    console.log(`\n=== Estoque - ${generoEscolhido} ===`);
    const filtrados = estoque.filter(item => item.genero === generoEscolhido);
    if (filtrados.length === 0) {
        console.log("Nenhum item encontrado desse gênero.");
    } else {
        filtrados.forEach(item => {
            console.log(`${item.id}. ${item.nome} - R$ ${formatarValor(item.preco)} [${item.tipo}]`);
        });
    }
    pause();
}

function adicionarCarrinho() {
    console.log("\n=== Adicionar ao Carrinho ===");
    estoque.forEach(item => {
        console.log(`${item.id}. ${item.nome} - R$${item.preco.toFixed(2)} [${item.tipo} - ${item.genero}]`);
    });

    let id = Number(readline.question("Digite o ID do produto que deseja adicionar: "));
    let produto = estoque.find(item => item.id === id);

    if (produto) {
        let qtd = Number(readline.question(`Digite a quantidade de ${produto.nome}: `));

        if (!isNaN(qtd) && qtd > 0) {
            carrinho.push({ ...produto, qtd });
            console.log(`${qtd}x ${produto.nome} foram adicionados ao carrinho!`);
        } else {
            console.log("Quantidade inválida!");
        }
    } else {
        console.log("Produto não encontrado!");
    }

    readline.question("Pressione ENTER para voltar ao Menu...");
}



function verCarrinho() {
    console.clear();
    console.log("\n=== Carrinho ===");
    if (carrinho.length === 0) {
        console.log("Carrinho vazio.");
        pause();
        return;
    }

    let total = 0;
    carrinho.forEach((c, i) => {
        const sub = c.preco * c.qtd;
        total += sub;
        console.log(`${i + 1}. ${c.nome} - R$ ${formatarValor(c.preco)} x ${c.qtd} = R$ ${formatarValor(sub)}`);
    });
    console.log(`\nTotal parcial: R$ ${formatarValor(total)}`);
    pause();
}

function finalizarCompra() {
    console.clear();
    if (carrinho.length === 0) {
        console.log("Seu carrinho está vazio.");
        pause();
        return;
    }

    let total = carrinho.reduce((acc, c) => acc + c.preco * c.qtd, 0);
    let desconto = clienteCadastrado ? total * 0.25 : 0;
    let totalFinal = total - desconto;

    console.log("=== Resumo da Compra ===");
    carrinho.forEach(c => {
        console.log(`- ${c.nome} x${c.qtd} -> R$ ${formatarValor(c.preco * c.qtd)}`);
    });
    console.log(`\nSubtotal: R$ ${formatarValor(total)}`);
    console.log(`Desconto (${clienteCadastrado ? "Cliente cadastrado 25%" : "0%"}): R$ ${formatarValor(desconto)}`);
    console.log(`Total a pagar: R$ ${formatarValor(totalFinal)}\n`);

    formasDePagamento(totalFinal);

    carrinho = [];
    pause();
}

function cadastrarCliente() {
    console.clear();
    
    const nome = readline.question("Olá! Informe seu nome para cadastro: ").trim();
    if (!nome) {
        console.log("Nome inválido.");
        pause();
        return;
    }

    const email = readline.question("Informe seu e-mail: ").trim();
    if (!email || !email.includes('@')) {
        console.log("E-mail inválido.");
        pause();
        return;
    }

    const telefone = readline.question("Informe seu telefone (apenas números): ").trim();
    if (!telefone || isNaN(telefone)) {
        console.log("Telefone inválido.");
        pause();
        return;
    }

    clienteCadastrado = true;
    console.log(`Cadastro concluído, ${nome}! Você ganhou 25% de desconto nas compras.`);
    console.log(`E-mail: ${email}`);
    console.log(`Telefone: ${telefone}`);
    pause();
}


function sair() {
    console.log("Saindo... Até a próxima!");
    process.exit(0);
}

menuPrincipal();
