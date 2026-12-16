
import { useState } from 'react'
import './App.css'

function App() {

  const [task, setTask] = useState(['task1', 'task2', 'task3'])
  const [inputvalue, setInputValue] = useState('')
  const [taskcomplete, setTaskCompleted] = useState([])

  // Add Task
  const addTask = () => {
    if (inputvalue.trim() === '') return

    setTask((prev) => [...prev, inputvalue])
    setInputValue('')
  }

  // Delete Task
  const deleteTask = (idx) => {
    setTask((prev) => prev.filter((el, i) => i !== idx))
  }

  // Complete Task
  const taskcompleted = (idx) => {
    setTaskCompleted((prev) => [...prev, task[idx]])
    setTask((prev) => prev.filter((el, i) => i !== idx))
  }

  // Undo Task
  const undotask = (idx) => {
    setTask((prev) => [...prev, taskcomplete[idx]])

    setTaskCompleted((prev) =>
      prev.filter((el, i) => i !== idx)
    )
  }

  return (
    <div>
      <h3>Task Scheduler</h3>

      <div>
        <input
          type="text"
          value={inputvalue}
          placeholder="Enter your task"
          onChange={(el) => setInputValue(el.target.value)}
        />

        <button onClick={addTask}>Add</button>

        <h3>Task List</h3>

        <ul>
          {
            task.map((el, idx) => (
              <li key={idx}>
                {el}
                <button onClick={() => deleteTask(idx)}>X</button>
                <button onClick={() => taskcompleted(idx)}>✅</button>
              </li>
            ))
          }
        </ul>

        <h3>Task Complete</h3>

        <ul>
          {
            taskcomplete.map((el, idx) => (
              <li key={idx}>
                {el}
                <button onClick={() => undotask(idx)}>Undo</button>
              </li>
            ))
          }
        </ul>

      </div>
    </div>
  )
}

export default App
