import { useEffect, useState } from 'react'
import './App.css'
import { CirclePlus, Trash } from 'lucide-react'
import axios from 'axios'


interface Task {
  _id: string;
  title: string;
  description: string;
  isCompleted: boolean;
}
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isChecked, setIsChecked] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<"all" | "completed" | "pending">("all")




  useEffect(() => {
    const fetchTasks = async () => {
      const response = await axios.get("http://localhost:8000/api/tasks");
      console.log(response.data);

      setTasks(response.data.tasks);

    }
    fetchTasks();
  }, [])

  const handleOnClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    // setIsModalOpen(true)
    e.preventDefault();
    setIsModalOpen(false);
    // console.log(title, description, isChecked);

    const response = await axios.post("http://localhost:8000/api/tasks", { title, description, isCompleted: isChecked });
    console.log(response.data);

    setTasks((prevTask) => [...prevTask, response.data.Task])




  }
  const handleCheckboxChange = async (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const updatedValue = e.target.checked;

    try {
      const response = await axios.patch(`http://localhost:8000/api/tasks/${id}`, { isCompleted: updatedValue });
      const updatedTask = response.data.Task; // single updated task from backend

      setTasks((prevTasks) =>
        prevTasks.map(task => task._id === id ? updatedTask : task)
      );
    } catch (err) {
      console.error(err);
    }
  };
  const handleDeleteTask = async (id: string) => {

    try {
      const response = await axios.delete(`http://localhost:8000/api/tasks/${id}`);
      const updatedTask = response.data.Task; // single updated task from backend

      setTasks((prevTask) => prevTask.filter((tasks) => tasks._id !== id))
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <>
      <div className='w-screen h-10 px-4 py-2 bg-slate-300 relative  '>
        <button className='absolute right-8 cursor-pointer' onClick={() => setIsModalOpen(!isModalOpen)}><CirclePlus className='' size={25} /></button>
      </div>
      <div>
        <button onClick={() => setFilter("all")} className='shadow-md bg-neutral-200'>all</button>
        <button onClick={() => setFilter("completed")} className='shadow-md bg-green-200'>completed</button>
        <button onClick={() => setFilter("pending")} className='shadow-md bg-red-200'>Pending</button>
      </div>


      {isModalOpen && (
        <div className='fixed inset-0 flex items-center justify-center z-50'>
          <div className='w-[40%] absolute flex flex-col h-[40rem] bg-slate-100  m-auto shadow-xl gap-5'>
            <div className='mx-6 my-6'>
              <input type="text" className='w-full bg-white py-2 px-4   ' onChange={(e) => setTitle(e.target.value)} placeholder='Enter Title here' />
            </div>
            <div className='mx-6 my-6'>
              <textarea className='w-full bg-neutral-200 py-2 px-4   ' placeholder='Enter Description here' rows={10} onChange={(e) => setDescription(e.target.value)} name="" id=""></textarea>
            </div>

            <div className='mx-6 my-6'>
              <p> Have you completed this Task?</p>
              <div className='flex gap-4'>
                <span >
                  <input type="radio" name="taskCompletion" id='completed' value={"true"} onChange={() => setIsChecked(true)} />
                  <label htmlFor="completed"> yes</label>

                </span>
                <span>
                  <input type="radio" name="taskCompletion" id='notCompleted' value={"false"} onChange={() => setIsChecked(false)} />
                  <label htmlFor="notCompleted"> No</label>

                </span>
              </div>
            </div>

            <button type='submit' onClick={handleOnClick} className='bg-slate-500 cursor-pointer text-white mx-6 my-6 py-2'> Submit</button>
          </div>
        </div>
      )}

      <div className='m-auto mt-[4rem] bg-slate-200 max-h-screen rounded-lg h-[40rem] w-[70rem] flex flex-col items-center gap-4 p-4 overflow-y-auto'>
        {tasks?.filter((task) => {
          if (filter === "completed") return task.isCompleted;
          if (filter === "pending") return !task.isCompleted;
          return true;
        }).map((task: any) => (
          <div className='w-[50rem] h-[4rem] relative bg-slate-100 py-2 px-4'>
            <div key={task._id} className=' text-2xl font-serif font-medium '>
              {task.title}
            </div>
            <p className='text-sm text-gray-500'>{task.description}</p>
            <div className='absolute right-2 bottom-4'>
              <label htmlFor="completed"> Completed</label>
              <input type="checkbox" checked={task.isCompleted} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleCheckboxChange(e, task._id)} className='ml-2' name="completed" id="completed" />
            </div>
            <span className='absolute right-100 bottom-4' onClick={() => handleDeleteTask(task._id)}> <button><Trash size={25} /></button></span>
          </div>
        ))}
      </div>

    </>
  )
}

export default App




