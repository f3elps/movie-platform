import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
/**
* Inicializa o banco de dados SQLite.
* Cria a tabela 'movies' se ela ainda não existir.
* @returns {Promise<import('sqlite').Database>} Uma promessa que resolve para a instância do banco de dados.
*/

export async function initializeDatabase() {
    try {
        // Abre a conexão com o banco de dados.
        // O arquivo 'movies.db' será criado no diretório do projeto se não existir.
        // O modo 'verbose' do driver sqlite3 fornece logs de erro mais detalhados, útil para depuração.

        const db = await open({
            filename: './movies.db',
            driver: sqlite3.verbose().Database
        });

        // Declaração SQL para criar a tabela de filmes.
        // 'IF NOT EXISTS' previne erros se a tabela já tiver sido criada.

        const createTableSql = `
            CREATE TABLE IF NOT EXISTS movies (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                director TEXT NOT NULL,
                rating REAL,
                box_office REAL,
                description TEXT,
                released_at DATE,
                genre TEXT
            );
        `;

        await db.exec(createTableSql);
        return db;
    } catch (error) {
        // Em caso de erro na inicialização, exibe uma mensagem e encerra o processo.
        // Isso é crucial, pois a aplicação não pode funcionar sem o banco de dados.

        console.error('❌ Erro ao inicializar o banco de dados:', error);
        process.exit(1);
    }
}

export async function addMovieInDb(db) {
    // Executa a instrução SQL INSERT para adicionar o novo filme.
    // Usar '?' (placeholders) previne ataques de SQL Injection.
    await db.run(
        `INSERT INTO movies (title, director, rating, box_office, description, released_at, genre)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [movieData.title, movieData.director, movieData.rating, movieData.box_office, movieData.description, movieData.released_at, movieData.genre]
    );
    console.log(`\n✅ Filme "${movieData.title}" adicionado com sucesso!`);
}