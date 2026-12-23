import db from "./db";

export function createUser(email, password){
    const result = db
    .prepare('INSERT INTO users(email, password) VALUES (?, ?)')
    .run(email, password);
    return result.lastInsertRowid;
}

export function getUserByEmail(prevState, formData) {
    const email = formData.get('email');
    const password = formData.get('password');
    
}