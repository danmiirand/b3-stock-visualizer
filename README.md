# B3 Stock Visualizer

Aplicativo web para visualização e análise de ações da B3 (Bolsa de Valores do Brasil).

## 🚀 Funcionalidades

*   **Cotações em Tempo Real**: Visualize preços e variações de ações brasileiras.
*   **Filtros Interativos**: Filtre por status (Em Alta/Em Baixa) e ordene por nome, preço ou variação.
*   **Visão Geral do Mercado**: Acompanhe os principais índices (Ibovespa, Dólar, Bitcoin).
*   **Gráficos Interativos**:
    *   Histórico de preços de 30 dias para cada ação.
    *   **Comparativo de Performance**: Compare a rentabilidade percentual de múltiplas ações no mesmo gráfico.
*   **Indicadores Fundamentalistas**: P/L, Market Cap, Máximas e Mínimas de 52 semanas.

## 🛠️ Tecnologias Utilizadas

*   **Backend**: Python 3, Flask
*   **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript
*   **Gráficos**: Chart.js
*   **API de Dados**: [Brapi.dev](https://brapi.dev) (Cotações e dados históricos)
*   **Banco de Dados**: SQLite (Configurado via SQLAlchemy)

## ⚙️ Instalação e Execução

### Pré-requisitos

*   Python 3.8+
*   Chave de API da Brapi (Gratuita)

### Passo a Passo

1.  **Clone o repositório**
    ```bash
    git clone https://github.com/seu-usuario/b3-stock-visualizer.git
    cd b3-stock-visualizer
    ```

2.  **Crie um ambiente virtual (Opcional, mas recomendado)**
    ```bash
    python -m venv venv
    # Windows
    venv\Scripts\activate
    # Linux/Mac
    source venv/bin/activate
    ```

3.  **Instale as dependências**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Configure as Variáveis de Ambiente**
    Crie um arquivo `.env` na raiz do projeto e adicione sua chave da Brapi:
    ```env
    BRAPI_API_KEY=sua_chave_aqui
    SECRET_KEY=sua_chave_secreta_flask
    ```

5.  **Execute a aplicação**
    ```bash
    python app.py
    ```

6.  **Acesse no navegador**
    Abra `http://127.0.0.1:5000`

## 📈 Metodologia de Desenvolvimento

O projeto foi desenvolvido seguindo uma abordagem ágil e modular:

1.  **Planejamento**: Definição de requisitos, estrutura de dados e endpoints da API.
2.  **Backend First**: Implementação da integração com a API Brapi e criação das rotas Flask.
3.  **Frontend**: Desenvolvimento da interface utilizando Bootstrap para responsividade e "Glassmorphism" para estética moderna.
4.  **Integração**: Conexão do frontend com o backend via Jinja2 e chamadas AJAX (fetch API) para dados dinâmicos.
5.  **Iteração**: Adição de funcionalidades avançadas como filtros interativos e gráficos comparativos baseados no feedback do usuário.

## 📄 Licença

Este projeto está sob a licença MIT.
