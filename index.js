
// Importa as bibliotecas necessárias.
// 'prompts' é uma biblioteca para criar interfaces de linha de comando interativas e amigáveis.
// 'initializeDatabase' é a nossa função customizada para configurar o banco de dados.
import prompts from 'prompts';
import { initializeDatabase, addMovieInDb } from './database.js';

/**
 * Lista todos os filmes do banco de dados em uma tabela formatada.
 * @param {import('sqlite').Database} db - A instância do banco de dados.
 * @returns {Promise<boolean>} - Retorna true se houver filmes, false caso contrário.
 */
async function listMovies(db) {
    // Executa uma consulta SQL para selecionar todos os filmes, ordenados por ID.
    const movies = await db.all('SELECT * FROM movies ORDER BY id');
    
    // Verifica se a consulta retornou algum filme.
    if (movies.length === 0) {
        console.log('\nℹ️  Nenhum filme encontrado na base de dados.');
        return false; // Sinaliza que não há filmes para outras funções.
    }

    // Exibe os filmes em um formato de tabela para melhor visualização.
    console.log('\n--- 🎬 Lista de Filmes ---');
    console.table(movies);
    return true;
}

/**
 * Pede ao usuário os detalhes de um novo filme e o adiciona ao banco de dados.
 * @param {import('sqlite').Database} db - A instância do banco de dados.
 */
async function addMovie(db) {
    console.log('\n--- ➕ Adicionar Novo Filme ---');
    
    // Usa a biblioteca 'prompts' para coletar os dados do filme do usuário. Ajuda na validação dos campos a serem inseridos no banco.
    const movieData = await prompts([
        { type: 'text', name: 'title', message: 'Título do filme:' },
        { type: 'text', name: 'director', message: 'Diretor:' },
        // A validação é feita diretamente no prompt para garantir que a nota esteja no intervalo correto.
        { type: 'number', name: 'rating', message: 'Nota (0-10):', float: true, validate: val => val >= 0 && val <= 10 ? true : 'A nota deve ser entre 0 e 10.' },
        { type: 'number', name: 'box_office', message: 'Bilheteria (em milhões):', float: true },
        { type: 'text', name: 'description', message: 'Descrição:' },
        { type: 'text', name: 'released_at', message: 'Data de Lançamento (AAAA-MM-DD):' },
        { type: 'text', name: 'genre', message: 'Gênero:' }
    ]);

    // Se o usuário cancelar a operação (pressionando Ctrl+C), o objeto pode não ter as propriedades.
    // Título e Diretor são considerados campos obrigatórios.
    if (!movieData.title || !movieData.director) {
        console.log('\n⚠️  Adição de filme cancelada. Título e Diretor são obrigatórios.');
        return;
    }

    await addMovieInDb(db);
}

/**
 * Permite ao usuário selecionar um filme pelo ID e editar seus detalhes.
 * @param {import('sqlite').Database} db - A instância do banco de dados.
 */
async function editMovie(db) {
    console.log('\n--- ✏️  Editar Filme ---');
    // Primeiro, lista os filmes para que o usuário saiba qual ID escolher.
    const hasMovies = await listMovies(db);
    if (!hasMovies) return; // Se não houver filmes, não há nada para editar.

    // Pede ao usuário o ID do filme a ser editado.
    const { id } = await prompts({
        type: 'number',
        name: 'id',
        message: 'Digite o ID do filme que deseja editar:'
    });

    // Se o usuário não digitar um ID (ou cancelar), encerra a função.
    if (!id) {
        console.log('\n⚠️  Edição cancelada.');
        return;
    }

    // Busca o filme no banco de dados para obter os valores atuais.
    const movie = await db.get('SELECT * FROM movies WHERE id = ?', [id]);
    if (!movie) {
        console.log(`\n❌ Filme com ID ${id} não encontrado.`);
        return;
    }

    console.log(`\nEditando: "${movie.title}". Pressione Enter para manter o valor atual.`);
    // Pede os novos valores, usando os valores atuais como 'initial'.
    // Isso permite que o usuário apenas pressione Enter para não alterar um campo.
    const newValues = await prompts([
        { type: 'text', name: 'title', message: 'Novo Título:', initial: movie.title },
        { type: 'text', name: 'director', message: 'Novo Diretor:', initial: movie.director },
        { type: 'number', name: 'rating', message: 'Nova Nota (0-10):', initial: movie.rating, float: true, validate: val => val >= 0 && val <= 10 ? true : 'A nota deve ser entre 0 e 10.' },
        { type: 'number', name: 'box_office', message: 'Nova Bilheteria (em milhões):', initial: movie.box_office, float: true },
        { type: 'text', name: 'description', message: 'Nova Descrição:', initial: movie.description },
        { type: 'text', name: 'released_at', message: 'Nova Data de Lançamento (AAAA-MM-DD):', initial: movie.released_at },
        { type: 'text', name: 'genre', message: 'Novo Gênero:', initial: movie.genre }
    ]);

    // Se o usuário cancelar no meio do preenchimento, o objeto de resposta pode estar incompleto.
    if (Object.keys(newValues).length < 7) {
        console.log('\n⚠️  Edição cancelada.');
        return;
    }

    // Executa a instrução SQL UPDATE para atualizar o filme no banco de dados.
    await db.run(
        `UPDATE movies SET title = ?, director = ?, rating = ?, box_office = ?, description = ?, released_at = ?, genre = ? WHERE id = ?`,
        [newValues.title, newValues.director, newValues.rating, newValues.box_office, newValues.description, newValues.released_at, newValues.genre, id]
    );
    console.log(`\n✅ Filme com ID ${id} atualizado com sucesso!`);
}

/**
 * Permite ao usuário selecionar um filme pelo ID e removê-lo do banco de dados.
 * @param {import('sqlite').Database} db - A instância do banco de dados.
 */
async function removeMovie(db) {
    console.log('\n--- 🗑️  Remover Filme ---');
    const hasMovies = await listMovies(db);
    if (!hasMovies) return;

    // Pede o ID do filme a ser removido.
    const { id } = await prompts({
        type: 'number',
        name: 'id',
        message: 'Digite o ID do filme que deseja remover:'
    });

    if (!id) {
        console.log('\n⚠️  Remoção cancelada.');
        return;
    }

    // Busca o filme para exibir seu nome na mensagem de confirmação.
    const movie = await db.get('SELECT * FROM movies WHERE id = ?', [id]);
    if (!movie) {
        console.log(`\n❌ Filme com ID ${id} não encontrado.`);
        return;
    }

    // Pede uma confirmação final antes de realizar uma ação destrutiva.
    const { confirm } = await prompts({
        type: 'confirm',
        name: 'confirm',
        message: `Tem certeza que deseja remover "${movie.title}"?`,
        initial: false // O padrão é 'Não' para segurança.
    });

    if (confirm) {
        // Executa a instrução SQL DELETE.
        await db.run('DELETE FROM movies WHERE id = ?', [id]);
        console.log(`\n✅ Filme "${movie.title}" removido com sucesso.`);
    } else {
        console.log('\nℹ️  Remoção cancelada.');
    }
}

/**
 * A função principal que executa o loop da aplicação.
 */
async function main() {
    // Define um manipulador para o evento 'cancel' do 'prompts' (quando o usuário pressiona Ctrl+C).
    const onCancel = () => {
        console.log('\n👋 Operação cancelada pelo usuário. Saindo...');
        process.exit(0);
    };

    // Inicializa o banco de dados e espera a conexão ser estabelecida.
    const db = await initializeDatabase();
    console.log('🗃️  Banco de dados inicializado com sucesso.');

    // Loop infinito que mantém o menu principal ativo.
    while (true) {
        console.log('\n==============================');
        console.log('🍿 Bem vindo ao Movie Database!');
        console.log('==============================');

        // Exibe o menu de opções para o usuário.
        const response = await prompts({
            type: 'select',
            name: 'action',
            message: 'O que você gostaria de fazer?',
            choices: [
                { title: '1) Adicionar filme', value: 'add' },
                { title: '2) Editar filme', value: 'edit' },
                { title: '3) Listar filmes', value: 'list' },
                { title: '4) Remover filme', value: 'remove' },
                { title: '5) Sair', value: 'exit' }
            ]
        }, { onCancel }); // Passa o manipulador de cancelamento para o prompt.

        // Usa uma estrutura switch para chamar a função correspondente à escolha do usuário.
        switch (response.action) {
            case 'add': await addMovie(db); break;
            case 'edit': await editMovie(db); break;
            case 'list': await listMovies(db); break;
            case 'remove': await removeMovie(db); break;
            case 'exit':
                console.log('\n👋 Até logo!');
                await db.close(); // Fecha a conexão com o banco de dados de forma limpa.
                return; // Sai do loop e encerra a função main.
        }
    }
}

// Ponto de entrada da aplicação.
// Chama a função main e captura quaisquer erros não tratados que possam ocorrer.
main().catch(err => {
    console.error("❌ Ocorreu um erro inesperado na aplicação:", err);
    process.exit(1);
});