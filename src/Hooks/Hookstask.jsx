import React from "react";
import { Usecontext } from "../Context/Usecontext";
import { useContext } from "react";
export const Hookstask = () => {
  const context = useContext(Usecontext);
  return context;
};
