
console.log("DEV QUEST iniciado!");

// EXPERIÊNCIA DO JOGADOR
let xp = 0;
let missoesConcluidas = 0;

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

// CONCLUIR MISSÕES
botoes.forEach((botao) => {

    botao.addEventListener("click", () => {

        if (botao.disabled) {
            return;
        }

        const xpGanho = Number(botao.dataset.xp);

        xp += xpGanho;
        missoesConcluidas++;

        botao.disabled = true;
        botao.textContent = "MISSÃO CONCLUÍDA!";

        atualizarTela();

        console.log(`Você ganhou ${xpGanho} XP!`);
    });

});
