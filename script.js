
console.log("DEV QUEST iniciado!");

// CARREGAR PROGRESSO SALVO
let progressoSalvo = JSON.parse(
    localStorage.getItem("devQuest")
);

let xp = progressoSalvo ? progressoSalvo.xp : 0;

let missoesConcluidas = progressoSalvo
    ? progressoSalvo.missoesConcluidas
    : 0;

let missoesSalvas = progressoSalvo
    ? progressoSalvo.missoesSalvas
    : [];

// ELEMENTOS DO HTML
const botoes = document.querySelectorAll(".complete-btn");

const nivelDisplay = document.querySelector("#player-level");
const xpText = document.querySelector("#xp-text");
const xpProgress = document.querySelector("#xp-progress");
const totalXp = document.querySelector("#total-xp");
const completedCount = document.querySelector("#completed-count");
const nextLevel = document.querySelector("#next-level");

// ATUALIZAR A TELA
function atualizarTela() {

    const xpPorNivel = 1000;

    const nivel = Math.floor(xp / xpPorNivel) + 1;
    const xpAtual = xp % xpPorNivel;
    const porcentagem = (xpAtual / xpPorNivel) * 100;

    nivelDisplay.textContent = `Nível ${nivel}`;
    xpText.textContent = `${xpAtual} / ${xpPorNivel} XP`;
    xpProgress.style.width = `${porcentagem}%`;

    totalXp.textContent = xp;
    completedCount.textContent = missoesConcluidas;

    nextLevel.textContent = `Próximo nível: ${nivel * xpPorNivel} XP`;
}

// SALVAR PROGRESSO
function salvarProgresso() {

    const progresso = {
        xp: xp,
        missoesConcluidas: missoesConcluidas,
        missoesSalvas: missoesSalvas
    };

    localStorage.setItem(
        "devQuest",
        JSON.stringify(progresso)
    );
}

// RESTAURAR MISSÕES CONCLUÍDAS
botoes.forEach((botao, indice) => {

    if (missoesSalvas.includes(indice)) {
        botao.disabled = true;
        botao.textContent = "MISSÃO CONCLUÍDA!";
    }

    botao.addEventListener("click", () => {

        if (botao.disabled) {
            return;
        }

        const xpGanho = Number(botao.dataset.xp);

        xp += xpGanho;
        missoesConcluidas++;

        missoesSalvas.push(indice);

        botao.disabled = true;
        botao.textContent = "MISSÃO CONCLUÍDA!";

        atualizarTela();
        salvarProgresso();

        console.log(`Você ganhou ${xpGanho} XP!`);
    });

});

// CARREGAR DADOS NA TELA
atualizarTela();
