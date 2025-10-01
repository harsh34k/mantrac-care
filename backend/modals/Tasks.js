import { Schema } from "mongoose";
import mongoose from "mongoose";

const TaskSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    isCompleted: {
        type: Boolean,
        default: false,
        required: true
    }
})
export const Task = mongoose.model("Task", TaskSchema)