const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

let students = [
  { id: 1, name: 'Rahim Ahmed', dept: 'CSE', gpa: 3.85 },
  { id: 2, name: 'Sumaiya Karim', dept: 'EEE', gpa: 3.92 }
];

app.get('/', (req, res) => {
  res.render('index', { students });
});

app.post('/add-student', (req, res) => {
  const { name, dept, gpa } = req.body;
  const newStudent = {
    id: students.length + 1,
    name,
    dept,
    gpa
  };
  students.push(newStudent);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});