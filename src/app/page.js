'use client'
import { useState } from "react"; 

const Home = () => {

  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])
  const addTodo = () => {
    if(!task.trim()) return;
    setTodos([...todos,{id: Math.random(), text:task, completed:false}]);
    setTask('')
  }
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  const check = (id) => {
    setTodos(todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, done: !todo.done }
      }
      return todo
    }))
  }


  return(
    <>
    <div className="bg-blue-900 p-[2rem] w-[30%] m-auto grid grid-cols-1 gap-[1rem] mt-[9rem] rounded-[2rem]">

      <h1 className="text-black font-extrabold text-4xl text-center">ToDoList</h1>

      <div className="flex gap-[1rem] justify-center">
        <input
          value={task}
          onChange={(e)=>setTask(e.target.value)}
          className="border-2 rounded-[1rem] p-[0.5rem]"  placeholder="what are we doing today?"/>

        <button className="bg-white text-black p-[0.5rem] rounded-[0.5rem] font-bold" onClick={addTodo}>Add</button>

      </div>

      <ul className=" bg-white p-[3rem] rounded-[2rem] flex flex-col gap-[0.5rem]">
         {todos.map((todo) => (
          <li className="flex flex-row justify-between text-white bg-black rounded-[0.7rem]" key={todo.id}>
            <span onClick={() => check(todo.id)} className={todo.done ? 'line-through text-green-500' : 'text-amber-200'} ><input type="checkbox"/> {todo.text}</span>
            <button className="bg-red-500 p-[0.3rem] rounded-[1rem] text-white" onClick={()=> deleteTodo(todo.id)}>❌</button> 
          </li>          
        ))} 
      </ul>3 
    </div>
    </>
  )
}
export default Home;