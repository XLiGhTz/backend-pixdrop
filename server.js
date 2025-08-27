const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Habilita o CORS para que seu frontend (rodando em outra porta) possa acessar esta API
app.use(cors());

// Dados dos produtos (similares aos que você tinha no frontend)
const mockProducts = [
    {
        id: "1",
        name: "Smartphone Pro X",
        price: 3299.99,
        installments: 10,
        image: "https://placehold.co/600x600/3498db/ffffff?text=Smartphone",
        description: "O mais recente smartphone com tecnologia de ponta, câmera de 108MP e tela AMOLED de 120Hz."
    },
    {
        id: "2",
        name: "Fone de Ouvido Bass+",
        price: 249.90,
        installments: 6,
        image: "https://placehold.co/600x600/2ecc71/ffffff?text=Fone",
        description: "Qualidade de som imersiva com cancelamento de ruído ativo e 20 horas de bateria."
    },
    {
        id: "3",
        name: "Smartwatch Fit+",
        price: 799.00,
        installments: 10,
        image: "https://placehold.co/600x600/e74c3c/ffffff?text=Smartwatch",
        description: "Monitore sua saúde e atividades físicas com estilo. GPS integrado e à prova d'água."
    },
    {
        id: "4",
        name: "Notebook UltraSlim",
        price: 5499.00,
        installments: 12,
        image: "https://placehold.co/600x600/9b59b6/ffffff?text=Notebook",
        description: "Leve, potente e com design elegante. Ideal para trabalho e entretenimento."
    },
    {
        id: "5",
        name: "Câmera Mirrorless 4K",
        price: 4199.50,
        installments: 12,
        image: "https://placehold.co/600x600/f1c40f/ffffff?text=Câmera",
        description: "Capture momentos incríveis com qualidade profissional em resolução 4K."
    },
    {
        id: "6",
        name: "Mochila Executiva",
        price: 350.00,
        installments: 8,
        image: "https://placehold.co/600x600/1abc9c/ffffff?text=Mochila",
        description: "Compartimento para notebook, resistente à água e com design moderno."
    },
    {
        id: "7",
        name: "Caixa de Som Bluetooth",
        price: 499.90,
        installments: 10,
        image: "https://placehold.co/600x600/34495e/ffffff?text=Caixa+de+Som",
        description: "Som potente e portátil para animar suas festas. Bateria de longa duração."
    },
    {
        id: "8",
        name: "Tênis de Corrida Boost",
        price: 599.99,
        installments: 10,
        image: "https://placehold.co/600x600/d35400/ffffff?text=Tênis",
        description: "Amortecimento responsivo para máximo conforto e performance na sua corrida."
    }
];


// Define a rota da API que o frontend irá chamar
app.get('/api/products', (req, res) => {
    console.log('Requisição recebida em /api/products');
    // Retorna os produtos em um objeto, como o frontend espera
    res.json({
        products: mockProducts
    });
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend rodando em http://localhost:${PORT}`);
});