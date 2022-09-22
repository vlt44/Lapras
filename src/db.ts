import {open, Database} from 'sqlite';
import sqlite3 from 'sqlite3';

export async function db() {
    const connection = await open({
        filename: "data.db",
        driver: sqlite3.Database,
    });
    // Run sql scripts from ./migrations
    await connection.migrate();

    return connection;
}