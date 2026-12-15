document.addEventListener("DOMContentLoaded", () => {
    // Contêiner flutuante para os botões de navegação
    const navFlutuante = document.createElement("div");
    navFlutuante.id = "nav-flutuante";

    // Botão de Subir ao Topo
    const btnTopo = document.createElement("button");
    btnTopo.id = "btn-topo";
    btnTopo.className = "btn-scroll";
    btnTopo.innerHTML = "&#9650;";
    btnTopo.title = "Voltar ao topo";
    btnTopo.setAttribute("aria-label", "Voltar ao topo da página");

    // Botão de Descer ao Final
    const btnBaixo = document.createElement("button");
    btnBaixo.id = "btn-baixo";
    btnBaixo.className = "btn-scroll";
    btnBaixo.innerHTML = "&#9660;";
    btnBaixo.title = "Ir para o final da página";
    btnBaixo.setAttribute("aria-label", "Ir para o final da página");

    navFlutuante.appendChild(btnTopo);
    navFlutuante.appendChild(btnBaixo);
    document.body.appendChild(navFlutuante);

    // Controla a visibilidade de cada botão conforme a posição da rolagem
    function atualizarBotoesScroll() {
        const scrollAtual = window.scrollY;
        const alturaVisivel = window.innerHeight;
        const alturaTotal = document.documentElement.scrollHeight;

        // Mostra o botão de subir se rolou mais de 250px
        if (scrollAtual > 250) {
            btnTopo.classList.add("visivel");
        } else {
            btnTopo.classList.remove("visivel");
        }

        // Mostra o botão de descer se ainda não chegou no final da página (margem de 150px)
        if (scrollAtual + alturaVisivel < alturaTotal - 150) {
            btnBaixo.classList.add("visivel");
        } else {
            btnBaixo.classList.remove("visivel");
        }
    }

    window.addEventListener("scroll", atualizarBotoesScroll);
    window.addEventListener("resize", atualizarBotoesScroll);
    atualizarBotoesScroll(); // Verifica o estado inicial assim que a página carrega

    // Rola suavemente até o topo
    btnTopo.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // Rola suavemente até o final da página
    btnBaixo.addEventListener("click", () => {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth"
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const botoesFiltro = document.querySelectorAll(".filtro-btn");
    const gruposPosicao = document.querySelectorAll(".grupo-posicao");

    if (botoesFiltro.length > 0 && gruposPosicao.length > 0) {
        botoesFiltro.forEach((botao) => {
            botao.addEventListener("click", () => {
                // Remove a classe 'ativo' de todos os botões e adiciona no clicado
                botoesFiltro.forEach((b) => b.classList.remove("ativo"));
                botao.classList.add("ativo");

                // Pega o valor do filtro (todos, goleiro, defensor, meia, atacante)
                const filtroSelecionado = botao.getAttribute("data-filtro");

                // Mostra ou esconde cada grupo de posição
                gruposPosicao.forEach((grupo) => {
                    const grupoPosicao = grupo.getAttribute("data-grupo");

                    if (filtroSelecionado === "todos" || grupoPosicao === filtroSelecionado) {
                        grupo.classList.remove("escondido");
                        grupo.style.display = "block";
                    } else {
                        grupo.classList.add("escondido");
                        grupo.style.display = "none";
                    }
                });
            });
        });
    }
});