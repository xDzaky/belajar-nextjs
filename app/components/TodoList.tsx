import { useState } from "react";

export default function TodoList() {
    const [task, setTask] = useState('')
    const [todos, setTodos] = useState()

    return (
        <div>
            <h1>Todo List</h1>
            <div>
            <input type="text" placeholder="Masukkan Tugas..."/>
            <button></button>
            </div>
            <ul>
                <li>
                    <span>{todos}</span>
                    <button>Hapus</button>
                </li>
            </ul>
        </div>
    )
}