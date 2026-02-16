import "./App.css";
import { Hookstask } from "./Hooks/Hookstask";
import { Taskform } from "./Pages/Taskform";
function App() {
  const { task,deletetask, updatetask } = Hookstask();

  return (
    <>
      <div>
        <h1>Prueba de task-master</h1>
        <Taskform></Taskform>
        <hr />
        <ul>
          {task.length === 0 ? (
            <p>la lista de los datos esta vacio</p>
          ) : (
            task.map((items) => (
              <li key={items.id}>
                {items.titulo}-{items.estado}
                <button onClick={() => updatetask(items.id)}>Check</button>
                <button onClick={() => deletetask(items.id)}>Eliminar</button>
              </li>
            ))
          )}
        </ul>
      </div>
    </>
  );
}

export default App;
