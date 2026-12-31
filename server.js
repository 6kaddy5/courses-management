import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './db.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/courses', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM courses');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

 /*app.get("/api/courses/:id", async function (req, res) {
  const [rows] = await db.query("SELECT * FROM courses  WHERE id = ?", [req.params.id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: "courses not found" });
  }
  res.json(rows[0]);
});*/


// POST add new course
app.post('/api/courses', async (req, res) => {
  try {
    const { course_name, description } = req.body;
    const [result] = await db.query(
      'INSERT INTO courses (course_name, description) VALUES (?, ?)',
      [course_name, description]
    );
    res.status(201).json({ id: result.insertId, course_name, description });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT update course
app.put('/api/courses/:id', async (req, res) => {
  try {
    const { course_name, description } = req.body;
    await db.query(
      'UPDATE courses SET course_name = ?, description = ? WHERE id = ?',
      [course_name, description, req.params.id]
    );
    res.json({ message: 'Course updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE course
app.delete('/api/courses/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM courses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*app.get('/api/dashboard', async (req, res) => {
  try {
    const [[courses]] = await db.query(
      'SELECT COUNT(*) AS total_courses FROM courses'
    );

    res.json({
      total_courses: courses.total_courses
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});*/

app.get('/api/dashboard', async (req, res) => {
  try {
    const [[courses]] = await db.query(
      'SELECT COUNT(*) AS total_courses FROM courses'
    );

    const [[users]] = await db.query(
      'SELECT COUNT(*) AS total_users FROM `users`'
    );

    res.json({
      total_courses: courses.total_courses,
      total_users: users.total_users
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:5000`);
});