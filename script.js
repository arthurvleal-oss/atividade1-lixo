const itens = document.querySelectorAll('.item');
const lixeiras = document.querySelectorAll('.lixeira');
const origem = document.querySelector('#origem');
const feedback = document.querySelector('#feedback');

itens.forEach(item => {
    item.addEventListener('dragstart', (evento) => {
        evento.dataTransfer.setData('text/plain', evento.target.id);
    });
});

lixeiras.forEach(lixeira => {
    lixeira.addEventListener('dragover', (evento) => {
        evento.preventDefault();
    });
    lixeira.addEventListener('drop', (evento) => {
        evento.preventDefault();
        const idItem = evento.dataTransfer.getData('text/plain');
        const itemArrastado = document.querySelector(`#${idItem}`);
        if (itemArrastado.dataset.tipo == lixeira.dataset.tipo) {
            lixeira.appendChild(itemArrastado);
            feedback.textContent = 'Correto! Item na Lixeira certa!';
            feedback.classList.add('sucesso');
            feedback.classList.remove('falha')
        } else {
            feedback.textContent = 'Errado! Item na lixeira incorreta!';
            feedback.classList.add('falha');
            feedback.classList.remove('sucesso')
        }

    });
});

origem.addEventListener('dragover', (evento) => {
    evento.preventDefault();
});
origem.addEventListener('drop', (evento) => {
    evento.preventDefault();
    const idItem = evento.dataTransfer.getData('text/plain');
    const itemArrastado = document.querySelector(`#${idItem}`);
    origem.appendChild(itemArrastado);



});