const express = require('express');
const router = express.Router();
const { getTasks, createTask, toggleTask, deleteTask } = require('../controllers/taskController');

router.route('/')
    .get(getTasks)
    .post(createTask);

router.route('/:id')
    .patch(toggleTask)
    .delete(deleteTask);

module.exports = router;