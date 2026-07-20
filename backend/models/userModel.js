import fs from 'fs/promises';
import path from 'path';
import bcrypt from 'bcryptjs';

const DATA_DIR = path.resolve('data');
const DATA_FILE = path.join(DATA_DIR, 'users.json');

async function initializeDatabase() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DATA_FILE);
    } catch {
      await fs.writeFile(DATA_FILE, '[]');
      console.log('📦 Local JSON database file initialized successfully.');
    }
  } catch (err) {
    console.error('Failed to initialize local JSON database:', err);
  }
}

initializeDatabase();

async function readUsers() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeUsers(users) {
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2));
}

export const UserModel = {
  async findByUsername(username) {
    if (!username) return null;
    const users = await readUsers();
    const matched = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    
    if (!matched) return null;
    
    return {
      ...matched,
      async comparePassword(candidatePassword) {
        return await bcrypt.compare(candidatePassword, this.password);
      }
    };
  },

  async create({ name, username, password }) {
    const users = await readUsers();
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const newUser = {
      name: name.trim(),
      username: username.trim().toLowerCase(),
      password: hashedPassword
    };
    
    users.push(newUser);
    await writeUsers(users);
    
    return newUser;
  }
};
export const User = {};
export default UserModel;
