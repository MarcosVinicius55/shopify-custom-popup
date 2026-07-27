# 🛍️ Shopify Complementary Product Popup

Um pop-up inteligente para recomendação de produtos complementares em lojas Shopify.

![Demonstração do pop-up](screenshots/popup-desktop.png)

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![Shopify](https://img.shields.io/badge/Shopify-Liquid-95BF47?logo=shopify&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?logo=css3&logoColor=white)
![Status](https://img.shields.io/badge/Status-Concluído-success)

---

## 📌 Sobre o projeto

Este projeto foi desenvolvido para melhorar a experiência de compra em uma loja Shopify.

Sempre que um cliente adiciona um produto ao carrinho, um pop-up é exibido sugerindo um produto complementar configurado através de Metafields da Shopify.

Toda a interação ocorre sem recarregar a página, proporcionando uma experiência mais fluida para o usuário.

---

## ✨ Funcionalidades

- Exibição automática após adicionar um produto ao carrinho
- Produto complementar configurável por Metafield
- Seleção de variantes
- Atualização dinâmica do preço
- Adição ao carrinho via AJAX
- Atualização do Mini Cart sem recarregar a página
- Abertura automática do Drawer do Carrinho
- Layout responsivo
- Compatível com dispositivos móveis
- Fechamento pelo botão, overlay ou tecla ESC

---

## 🛠 Tecnologias

- Shopify Liquid
- JavaScript (ES6)
- CSS3
- AJAX (Fetch API)
- Shopify AJAX Cart API

---

## 📂 Estrutura do projeto

```
shopify-complementary-product-popup
│
├── assets
│   ├── popup-produto-complementar.css
│   └── popup-produto-complementar.js
│
├── sections
│   └── produto-complementar-popup.liquid
│
├── screenshots
│
├── demo
│
└── README.md
```

---

## 📱 Demonstração

### Desktop

![Demonstração do pop-up no desktop](screenshots/popup-desktop.png)

### Mobile

O vídeo de demonstração está disponível em:

[Assistir à demonstração no celular](demo/mobile-demo.MP4)

---

## 🚀 Como funciona

1. O cliente adiciona um produto ao carrinho.
2. O popup é aberto automaticamente.
3. O cliente pode escolher a variante do produto complementar.
4. O item é adicionado utilizando a Shopify AJAX API.
5. O Mini Cart é atualizado automaticamente.
6. O Drawer do carrinho é aberto mostrando os dois produtos.

---

## 📚 Aprendizados

Durante o desenvolvimento deste projeto pude praticar:

- JavaScript
- Manipulação do DOM
- Eventos personalizados
- Requisições assíncronas (Fetch API)
- Shopify Liquid
- Metafields
- Integração com a Shopify AJAX API
- CSS Responsivo

---

## 👨‍💻 Autor

Marcos Vinícius Aparecido de Paula

Estudante de Engenharia de Controle e Automação – UFLA