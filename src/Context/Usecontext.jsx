import { createContext, useState, useEffect } from "react";
export const Usecontext = createContext();
export const Contextprovider = ({ children }) => {
  const estado = localStorage.getItem("tasks");
  const [task, settask] = useState(estado ? JSON.parse(estado) : []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]);
  const addtask = (titulo) => {
    const datos = {
      id: Date.now(),
      titulo: titulo,
      estado: "Pendiente",
    };
    settask([...task, datos]);
  };
  const deletetask = (id) => {
    const datos = task.filter((items) => items.id != id);
    settask(datos);
  };
  const updatetask = (id) => {
    const dato = task.map((items) =>
      items.id == id
        ? {
            ...items,
            estado: items.estado == "Pendiente" ? "Completado" : "Pendiente",
          }
        : items,
    );
    settask(dato);
  };
  return (
    <Usecontext.Provider value={{ addtask, task, deletetask, updatetask }}>
      {children}
    </Usecontext.Provider>
  );
};
