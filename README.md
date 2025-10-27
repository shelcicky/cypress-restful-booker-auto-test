# Cypress Restful Booker Auto Test

Este projeto tem como objetivo automatizar e validar operações CRUD na API de reservas do sistema **Restful-Booker** utilizando o framework Cypress.  
Ele cobre cenários de criação, listagem, consulta por ID, atualização (completo e parcial) e exclusão de reservas.

## Cenário de funcionamento previsto

De forma resumida, os testes visam:

- Criar uma nova reserva (booking) com payload válido.  
- Verificar se a reserva criada aparece na listagem geral.  
- Consultar a reserva por ID e validar que os dados retornados correspondem ao payload enviado.  
- Atualizar a reserva por ID (completo) e validar os dados resultantes.  
- Fazer uma atualização parcial da reserva (alterar apenas alguns campos) e validar o resultado.  
- Excluir a reserva por ID e verificar que a operação foi bem-sucedida.

## Pré-requisitos

- Node.js 20.x, 22.x, >=24.x
- Acesso à internet para consumir as APIs em **Restful-Booker**
- (Opcional) Editor de código à sua escolha  

### Instalação

1. Clone este repositório:
   ```bash
   git clone git@github.com:shelcicky/cypress-restful-booker-auto-test

2. Acesse o diretório do projeto e instale as dependências:
    ```bash
    cd cypress-restful-booker-auto-test
    npm install

## ⚙️ Executando o projeto
### - Execute o seguinte comando no diretório raiz do projeto

1. Para executar os testes:
    ```bash
    npx cypress run

## 🛠️ Construído com
* [Node.js](https://nodejs.org/)
* [Cypress](https://www.cypress.io/)

## ✒️ Autor
* **Shelcicky Wilkerson** - [LinkedIn](https://www.linkedin.com/in/shelcicky/) / [Github](https://github.com/shelcicky)