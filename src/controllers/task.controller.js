const Task = require("../models/task.model");

async function index(req, res, next) {
    try {
        const tasks = await Task.findAll();
        res.json(tasks);
    } catch (error) {
        next(error);
    }
}
async function show(req, res, next) {
    try {
        // req.params.id lấy id theo trình duyệt
        const task = await Task.findOne(req.params.id);
        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }
        res.json(task);
    } catch (error) {
        next(error);
    }
}
async function store(req, res, next) {
    try {
        const id = await Task.create(req.body);
        const task = await Task.findOne(id);

        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
}

async function update(req, res, next) {
    try {
        const affectedRows = await Task.update(req.params.id, req.body);
        if (affectedRows === 0) {
            return res.status(404).json({
                message: "Task not found",
            });
        }
        const task = await Task.findOne(req.params.id);
        res.json(task);
    } catch (error) {
        next(error);
    }
}
async function deleteTask(req, res, next) {
    try {
        const deleteRows = await Task.destroy(req.params.id);

        if (deleteRows === 0) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        res.json({
            message: "Task deleted successfully",
        });
    } catch (error) {
        next(error);
    }
}
module.exports = {
    index,
    show,
    store,
    update,
    delete: deleteTask,
};
