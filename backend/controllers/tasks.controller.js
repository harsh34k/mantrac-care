import { Task } from "../modals/Tasks.js";

const getallTasks = async (req, res) => {
    //todo: fetch tasks form db and send a response

    const allTasks = await Task.find();
    if (allTasks.length === 0) {
        return res.status(404).json({
            message: "No tasks found"
        })
    }
    return res.status(200).json({
        message: 'All tasks fetched successfully',
        tasks: allTasks
    })

};

const createNewTask = async (req, res) => {
    //create a new task
    const { title, description, isCompleted } = req.body;
    console.log(title, description, isCompleted);

    if (!title || !description) {
        return res.status(400).json({
            message: "Title and description are required"
        })
    }

    const newTask = await Task.create({
        title: title,
        description: description,
        isCompleted: isCompleted
    })
    if (!newTask) {
        return res.status(500, "Error while creating new Task")
    }

    return res.status(200).json({
        message: "Task created Succesffully",
        Task: newTask
    })
}
const updateNewTask = async (req, res) => {
    //update a new task

    const id = req.params.id;
    const { title, description, isCompleted } = req.body;
    if (!title && !description && typeof isCompleted === "undefined") {
        return res.status(400).json({
            message: "Invalid Data Provided"
        })
    }

    const task = await Task.findById(id);
    if (!task)
        return res.status(404).json({ message: "Task not found" });

    const updatedTask = await Task.findByIdAndUpdate(id, {
        title: title,
        description: description,
        isCompleted: isCompleted
    }, { new: true })
    if (!updatedTask) {
        return res.status(500, "Error while updating new Task")
    }

    return res.status(200).json({
        message: "Task updated Succesffully",
        Task: updatedTask
    })
}

const deleteNewTask = async (req, res) => {
    //update a new task

    const id = req.params.id;

    const task = await Task.findById(id);
    if (!task)
        return res.status(404).json({ message: "Task not found" });

    const deletedTask = await Task.findByIdAndDelete(id)
    if (!deletedTask) {
        return res.status(500, "Error while deleting new Task")
    }

    return res.status(200).json({
        message: "Task deleted Succesffully",
    })
}
export { getallTasks, deleteNewTask, createNewTask, updateNewTask };