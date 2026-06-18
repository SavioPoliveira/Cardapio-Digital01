document.addEventListener('DOMContentLoaded', () => {
    const orderItems = {};
    const whatsappNumber = "5591999999999"; // COLOQUE SEU WHATSAPP AQUI (Ex: 55 + DDD + Número)

    // Seleciona todos os cards de itens do menu
    const menuItems = document.querySelectorAll('.menu-item');

    menuItems.forEach(item => {
        const id = item.getAttribute('data-id');
        const price = parseFloat(item.getAttribute('data-price'));
        const name = item.querySelector('.item-name').innerText;
        
        const btnMinus = item.querySelector('.btn-minus');
        const btnPlus = item.querySelector('.btn-plus');
        const btnItemOrder = item.querySelector('.btn-item-order'); // Botão vermelho interno
        const quantityDisplay = item.querySelector('.item-quantity');

        // Função padrão para adicionar 1 unidade
        function addItem() {
            if (!orderItems[id]) {
                orderItems[id] = { name: name, price: price, quantity: 0 };
            }
            orderItems[id].quantity++;
            updateUI();
        }

        // Clicar no botão "+"
        btnPlus.addEventListener('click', (e) => {
            e.preventDefault();
            addItem();
        });

        // Clicar no botão vermelho "FAZER PEDIDO" do item também adiciona ao carrinho
        if (btnItemOrder) {
            btnItemOrder.addEventListener('click', (e) => {
                e.preventDefault();
                addItem();
                // Dá um feedback visual rápido para o cliente saber que foi adicionado
                btnItemOrder.style.backgroundColor = "#1ebd58";
                btnItemOrder.innerText = "Adicionado!";
                setTimeout(() => {
                    btnItemOrder.style.backgroundColor = "#cc0000";
                    btnItemOrder.innerHTML = 'Fazer Pedido <span style="margin-left:5px;">🟢</span>';
                }, 1000);
            });
        }

        // Clicar no botão "-"
        btnMinus.addEventListener('click', (e) => {
            e.preventDefault();
            if (orderItems[id] && orderItems[id].quantity > 0) {
                orderItems[id].quantity--;
                if (orderItems[id].quantity === 0) {
                    delete orderItems[id];
                }
                updateUI();
            }
        });


        

        // Atualiza a quantidade do item na tela
        function updateUI() {
            const currentQty = orderItems[id] ? orderItems[id].quantity : 0;
            quantityDisplay.innerText = currentQty;
            calculateTotal();
        }
    });

    // Calcula o valor total e atualiza a barra fixa inferior
    function calculateTotal() {
        let total = 0;
        for (const key in orderItems) {
            total += orderItems[key].price * orderItems[key].quantity;
        }
        
        const totalDisplay = document.getElementById('total-price');
        if (totalDisplay) {
            totalDisplay.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
        }
        return total;
    }

    // AÇÃO DO BOTÃO VERDE DO RODAPÉ: ENVIAR PARA O WHATSAPP
    const btnWhatsSubmit = document.getElementById('btn-whatsapp');
    if (btnWhatsSubmit) {
        btnWhatsSubmit.addEventListener('click', () => {
            let total = calculateTotal();
            if (total === 0) {
                alert('Seu carrinho está vazio! Adicione itens clicando em "Fazer Pedido" nos pratos.');
                return;
            }

            // Monta o texto da mensagem do WhatsApp
            let message = `*Olá! Gostaria de fazer o seguinte pedido:* 📝\n\n`;
            
            for (const key in orderItems) {
                const item = orderItems[key];
                const subtotal = item.price * item.quantity;
                message += `✅ *${item.quantity}x* _${item.name}_\n`;
                message += `   Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}\n\n`;
            }
            
            message += `──────────────────\n`;
            message += `💰 *Total do Pedido:* R$ ${total.toFixed(2).replace('.', ',')}`;

            // Codifica o texto para o link do navegador
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${5591981290409}&text=${encodedMessage}`;

            // Abre a janela do WhatsApp com as informações prontas
            window.open(whatsappUrl, '_blank');
        });
    }

    // AÇÃO DO BOTÃO BRANCO DO RODAPÉ (FAZER PEDIDO GERAL)
    const btnOrderSubmit = document.getElementById('btn-order');
    if (btnOrderSubmit) {
        btnOrderSubmit.addEventListener('click', () => {
            let total = calculateTotal();
            if (total === 0) {
                alert('Por favor, adicione itens ao seu pedido primeiro.');
                return;
            }
            alert('Resumo do pedido gerado com sucesso! Agora clique no botão verde "Enviar WhatsApp" para concluir o envio.');
        });
    }

    // Alternar classe ativa no menu de navegação ao clicar
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Remove "active" de todos
        navLinks.forEach(item => item.classList.remove('active'));
        // Adiciona apenas no que foi clicado
        link.classList.add('active');
    });
});

});