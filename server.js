import express from 'express';
import cors from 'cors';
import pkg from 'pg';
const { Pool } = pkg;
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'Xx5Q29SEaK';

const app = express();
const port = 5000;

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'shelter',
  password: '0910',
  port: 5432,
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('Ошибка подключения:', err.stack);
    process.exit(1);
  }
  release();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['Authorization']
}));

const authenticate = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) {
    return res.status(403).json({ error: 'Access denied, no token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const userExists = await pool.query('SELECT * FROM users WHERE email = $1 OR username = $2', [email, username]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: 'Пользователь с таким email или именем уже существует' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { rows } = await pool.query(`
      INSERT INTO users (username, email, password_hash)
      VALUES ($1, $2, $3)
      RETURNING id, username, email
    `, [username, email, hashedPassword]);

    const user = rows[0];
    const token = jwt.sign(
      { id: user.id }, 
      JWT_SECRET, 
      { expiresIn: '1h' }
    );

    res.status(201).json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(400).json({ error: error.message || 'Ошибка регистрации' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email и пароль обязательны' });
    }

    const { rows } = await pool.query(
      'SELECT * FROM users WHERE LOWER(email) = LOWER($1)', 
      [email.trim()]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Неверные учетные данные' });
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Неверные учетные данные' });
    }

    const token = jwt.sign(
      { id: user.id }, 
      JWT_SECRET, 
      { expiresIn: '1h' }
    );

    res.status(200).json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

app.get('/api/pets', async (req, res) => {
  try {
    const { type, status, age, health, gender } = req.query;

    let query = 'SELECT * FROM pets WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (type) {
      query += ` AND type = $${paramIndex}`;
      params.push(type);
      paramIndex++;
    }

    if (status) {
      query += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (health) {
      query += ` AND health = $${paramIndex}`;
      params.push(health);
      paramIndex++;
    }

    if (gender) {
      query += ` AND gender = $${paramIndex}`;
      params.push(gender);
      paramIndex++;
    }

    if (age) {
      const ageNum = parseInt(age);
      if (!isNaN(ageNum)) {
        query += ` AND age = $${paramIndex}`;
        params.push(ageNum);
        paramIndex++;
      }
    }

    const { rows } = await pool.query(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({
      error: 'Ошибка при получении данных о питомцах'
    });
  }
});

app.get('/api/needed-items', authenticate, async (req, res) => {
  try {
    const query = 'SELECT * FROM NeededItems ORDER BY created_at DESC';
    const { rows } = await pool.query(query);
    res.json(rows);
  } catch (error) {
    console.error('Ошибка при запросе нужных вещей:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Сервер работает на http://localhost:${port}`);
});
