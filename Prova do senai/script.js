const animais = {
    mia: "Mia",
    thor: "Thor",
    ronaldo: "Ronaldo",
    joh: "Joh"
};

const mensagem = document.getElementById("mensagem-adocao");

const botoes = document.querySelectorAll(".adotar-pet, #adotar");

botoes.forEach(botao => {
    botao.addEventListener("click", function() {
        const pet = this.dataset.pet;
        mensagem.innerHTML = `
            ❤️ Obrigado por adotar!
            <p>Você acabou de dar uma nova chance de amor para ${animais[pet]}!</p>
        `;
        mensagem.style.display = "block";
        mensagem.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});



