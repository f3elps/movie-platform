# 🎬 Movie Platform CLI

Uma aplicação de linha de comando (CLI) simples e interativa para gerenciar um banco de dados de filmes. Construída com Node.js e SQLite, esta ferramenta permite realizar operações de CRUD (Criar, Ler, Atualizar, Deletar) de forma intuitiva no seu terminal.

## ✨ Recursos

- **Adicionar Filmes**: Insira novos filmes no banco de dados com informações detalhadas.
- **Editar Filmes**: Atualize os dados de um filme existente, selecionando-o pelo seu ID.
- **Listar Filmes**: Visualize todos os filmes cadastrados em uma tabela organizada.
- **Remover Filmes**: Exclua filmes do banco de dados com uma etapa de confirmação para segurança.
- **Interface Interativa**: Menus e prompts amigáveis para guiar o usuário.

## 🛠️ Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)**: Ambiente de execução para o JavaScript.
- **[SQLite](https://www.sqlite.org/)**: Banco de dados SQL leve e baseado em arquivo, ideal para aplicações locais.
- **[prompts](https://www.npmjs.com/package/prompts)**: Biblioteca para criar prompts de linha de comando interativos e elegantes.
- **[sqlite3](https://www.npmjs.com/package/sqlite3)**: Driver para a comunicação entre Node.js e SQLite.
- **[sqlite](https://www.npmjs.com/package/sqlite)**: Biblioteca wrapper que facilita o uso do `sqlite3` com a sintaxe moderna de `async/await`.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter o seguinte instalado em sua máquina:
- **Node.js** (versão 18.x ou superior é recomendada)
- **npm** (geralmente instalado junto com o Node.js)

## 🚀 Configuração e Instalação

Siga os passos abaixo para configurar o ambiente de desenvolvimento:

1.  **Clone o repositório** (ou baixe os arquivos para um diretório local):
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    ```

2.  **Navegue até o diretório do projeto**:
    ```bash
    cd movie-platform
    ```

3.  **Instale as dependências** listadas no `package.json`:
    ```bash
    npm install
    ```

## ▶️ Executando a Aplicação

Para iniciar a aplicação, execute o seguinte comando no seu terminal:

```bash
npm start
```

Você verá o menu principal e poderá começar a interagir com o banco de dados de filmes.

## 🐳 Executando com Docker (Opcional)

Você também pode executar a aplicação dentro de um container Docker, o que garante um ambiente isolado e consistente.

1.  **Construa a imagem Docker**:
    No diretório raiz do projeto (onde o `Dockerfile` está localizado), execute:
    ```bash
    docker build -t movie-cli-app .
    ```

2.  **Execute o container**:
    Para rodar a aplicação de forma interativa, use o comando abaixo. O banco de dados será criado e armazenado *dentro* do container, sendo perdido quando o container for removido.
    ```bash
    docker run -it --rm movie-cli-app
    ```

3.  **Executando com persistência de dados**:
    Para que o arquivo do banco de dados (`movies.db`) não seja perdido, podemos mapear um volume do seu computador (host) para o container.

    Execute o container mapeando o diretório atual para o diretório de trabalho da aplicação dentro do container:
    ```bash
    # Para Linux/macOS
    docker run -it --rm -v $(pwd):/usr/src/app movie-cli-app

    # Para Windows (PowerShell)
    docker run -it --rm -v ${PWD}:/usr/src/app movie-cli-app
    ```
    Dessa forma, o arquivo `movies.db` será criado e salvo na pasta do seu projeto local, persistindo entre as execuções do container.

## 📖 Como Usar

Ao iniciar a aplicação, um menu principal será exibido com as seguintes opções:

1.  **Adicionar filme**: Você será solicitado a preencher os detalhes do novo filme, como título, diretor, nota, etc.
2.  **Editar filme**: Primeiro, uma lista de todos os filmes será exibida. Em seguida, você deverá digitar o `ID` do filme que deseja editar. Os campos atuais serão exibidos e você poderá inserir novos valores ou pressionar `Enter` para manter os existentes.
3.  **Listar filmes**: Exibe uma tabela no console com todos os filmes e suas informações.
4.  **Remover filme**: Assim como na edição, você verá a lista de filmes e deverá fornecer o `ID` do filme a ser removido. Uma confirmação será solicitada antes da exclusão.
5.  **Sair**: Encerra a aplicação de forma segura, fechando a conexão com o banco de dados.

## 🗃️ Estrutura do Banco de Dados

A aplicação controla uma única tabela chamada `movies`, que é criada automaticamente no arquivo `movies.db`.

### Tabela `movies`

| Coluna        | Tipo    | Restrições                  | Descrição                                         |
|---------------|---------|-----------------------------|---------------------------------------------------|
| `id`          | INTEGER | PRIMARY KEY, AUTOINCREMENT  | Identificador único para cada filme.              |
| `title`       | TEXT    | NOT NULL                    | O título do filme.                                |
| `director`    | TEXT    | NOT NULL                    | O nome do diretor.                                |
| `rating`      | REAL    |                             | A nota do filme (ex: 8.5).                        |
| `box_office`  | REAL    |                             | A bilheteria em milhões (ex: 150.5).              |
| `description` | TEXT    |                             | Uma breve sinopse ou descrição do filme.          |
| `released_at` | DATE    |                             | A data de lançamento no formato `AAAA-MM-DD`.     |
| `genre`       | TEXT    |                             | O gênero do filme (ex: 'Ação', 'Comédia').        |

## 📂 Estrutura do Projeto

```
movie-platform/
├── node_modules/      # Dependências do projeto (gerado pelo npm)
├── .gitignore         # Arquivos e pastas a serem ignorados pelo Git
├── database.js        # Lógica de conexão e inicialização do banco de dados
├── index.js           # Arquivo principal da aplicação (lógica do menu e CRUD)
├── Dockerfile         # Instruções para construir a imagem Docker
├── movies.db          # Arquivo do banco de dados SQLite (gerado na execução)
├── package.json       # Metadados do projeto e lista de dependências
└── README.md          # Este arquivo
```
