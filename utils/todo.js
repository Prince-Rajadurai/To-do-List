// const fs = require('fs');
// const path = require('path');
// const filePath = path.join(__dirname, '..', 'List', 'list.json');


// function loadData() {

//    if (!fs.existsSync(filePath)) {
//       fs.writeFileSync(filePath, '[]');
//    }
//    data = fs.readFileSync(filePath, "utf-8");
//    return JSON.parse(data);
// }

// function writeData(data) {
//    fs.writeFileSync(filePath, JSON.stringify(data));
// }

// function addTask(taskName, description) {

//    let data = loadData();

//    const exists = data.some(e => e.task === taskName);
//    if (exists) return false;

//    let taskobj = {
//       "task": taskName,
//       "description": description
//    }
//    data.push(taskobj);
//    writeData(data);
//    return true;
// }

// function editTask(taskName, description) {
//    let data = loadData();
//    let temp = false;
//    let newData = data.map(x => {
//       if (x.task == taskName) {
//          x.description = description;
//          temp = true;
//       }
//    });
//    if (temp) {
//       writeData(data);
//       return true;
//    } else {
//       return false;
//    }
// }

// function deleteTask(taskName) {
//    let data = loadData();
//    let initialLength = data.length;

//    data = data.filter(x => x.task !== taskName);

//    if (data.length == initialLength) {
//       return false;
//    }

//    writeData(data);
//    return true;
// }

// function getAllTasks() {
//    return loadData();
// }


// function getTask(taskName) {
//    let data = loadData();
//    return data.find(x => x.task === taskName) || null;
// }

// function deleteAllTasks() {
//    writeData([]);
// }
const db = require('../db.js');

async function addTask(taskName, description) {
   const [rows] = await db.query(
      'SELECT * FROM tasks WHERE task_name = ?',
      [taskName]
   );

   if (rows.length > 0) return false;

   await db.query(
      'INSERT INTO tasks (task_name, task, status) VALUES (?, ?, "pending")',
      [taskName, description]
   );

   return true;
}

async function editTask(taskName, description) {
   const [result] = await db.query(
      'UPDATE tasks SET task = ? WHERE task_name = ?',
      [description, taskName]
   );

   return result.affectedRows > 0;
}

async function deleteTask(taskName) {
   const [result] = await db.query(
      'UPDATE tasks SET status = "completed" WHERE task_name = ?',
      [taskName]
   );

   return result.affectedRows > 0;
}

async function getAllTasks() {
   const [rows] = await db.query(
      'SELECT task_name AS task, task AS description FROM tasks WHERE status = "pending"'
   );
   return rows;
}

module.exports = { addTask, editTask, deleteTask, getAllTasks };
