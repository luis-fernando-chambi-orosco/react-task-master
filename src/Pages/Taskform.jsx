import { Hookstask } from "../Hooks/Hookstask";
import { useState } from "react";
export const Taskform = () => {
  const [dato, setdato] = useState("");
  const { addtask } = Hookstask();
  const hadsubmit = (e) => {
    e.preventDefault();
    addtask(dato);
    setdato("");
  };
  return (
    <form onSubmit={hadsubmit}>
      <input
        type="text"
        placeholder="ingrese el titulo"
        value={dato}
        onChange={(e) => setdato(e.target.value)}
      />
      <button type="submit">Enviar</button>
    </form>
  );
};
