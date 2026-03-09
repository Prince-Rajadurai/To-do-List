const express = require('express');
const path = require('path');
const { addTask, editTask, deleteTask, getAllTasks } = require('./utils/todo');

const app = express();
app.use(express.json());

// serve static files
app.use(express.static(path.join(__dirname, 'public')));

// set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname,'public', 'views'));

// pages
app.get('/', (req, res) => {
  res.render('home', { title: 'Home', activePage: 'home' });
});

app.get('/home', (req, res) => {
    res.render('home', { title: 'Home', activePage: 'home' });
  });

app.get('/about', (req, res) => {
  res.render('about', { title: 'About', activePage: 'about' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact', activePage: 'contact' });
});


app.get('/todos', async (req, res) => {
    try {
        res.json(await getAllTasks());
    } catch (err) {
        res.json({ error: 'Failed to fetch tasks' });
    }
});


app.post('/todos',async (req, res) => {
    const { task, description } = req.body;

    if (!task || !description) {
        return res.json({ error: 'Task and description required' });
    }

    if (await addTask(task, description)) {
        return res.json({ message: 'Task added successfully' });
    } else {
        return res.json({ message: 'Task already exist' });
    }
});

app.delete("/todos",async (req, res) => {
    const { taskName } = req.body;
    if (!taskName) {
        return res.json({ error: "Task Name cannot be empty" });
    }

    if (await deleteTask(taskName)) {
        return res.json({ message: "Task deleted Succesfully" });
    } else {
        return res.json({ message: "Task not Found" });
    };
});

app.put("/todos",async (req,res) => {
    const {taskName, description} = req.body;
    if (!description) {
        return res.json({ error: "Description cannot be empty" });
    }
    if (!taskName) {
        return res.json({ error: "Task Name cannot be empty" });
    }

    if (await editTask(taskName, description)) {
        return res.json({ message: "Task Edited Succesfully" });
    } else {
        return res.json({ message: "Task not Found" });
    };
})




// port
const port = 3910;

app.listen(port, (err) => {
    if (err) {
        console.log("Server not working")
    } else {
        console.log("Server running on port: " + port);
    }
});




