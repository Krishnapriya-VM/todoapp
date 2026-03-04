import styles from './form.module.css';
import { useState } from "react";

export default function Form({todos, setTodos}){
    //const [todo, setTodo] = useState('');
    const [todo, setTodo] = useState({name: '', done: false})

    function handleSubmit(e){
    e.preventDefault();
    setTodos([...todos,todo])
    setTodo({name: '', done: false})
    }

    return(
        <form className={styles.todoForm} onSubmit={handleSubmit}>
            <div className={styles.inputContainer}>
                <input className={styles.modernInput} 
                onChange={(e) => setTodo({name: e.target.value, done: false})}
                type="text" value={todo.name} placeholder='Enter the todo item...' />
                    <button className={styles.modernButton} >ADD</button>
             </div>
        </form>
    )
}