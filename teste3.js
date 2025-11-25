const yesButton = document.querySelector('.yes');

        // Função para mover o botão "Sim"
        yesButton.addEventListener('mouseover', () => {
            // Obtém o tamanho da tela visível e do botão
            const maxX = window.innerWidth * 0.4 - yesButton.offsetWidth; // Limita a área em 40% da largura da tela
            const maxY = window.innerHeight * 0.4 - yesButton.offsetHeight; // Limita a área em 40% da altura da tela

            // Gera valores aleatórios dentro dos limites reduzidos
            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;

            // Move o botão para a nova posição com 'transform'
            yesButton.style.transform = `translate(${randomX}px, ${randomY}px)`;
        });
        
function reloadPage(){
    location.reload();
}   

function showMessage() {
    const messageSpan = document.getElementById('message');
    messageSpan.style.display = 'inline'; // Exibe a mensagem
}

function showMessageAndReload() {
    // Exibe a mensagem
    const messageSpan = document.getElementById('message');
    messageSpan.style.display = 'inline'; // Exibe a mensagem

    // A página será recarregada após 2 segundos para permitir a visualização da mensagem
    setTimeout(function() {
        location.reload(); // Recarrega a página
    }, 1000); // A página será recarregada após 2 segundos
}