import groq from "groq";
import { createContext, ReactNode, useEffect, useState } from "react";


interface ContextData {
  data: string[];
}

interface ContextProviderProps {
  children: ReactNode 
}

export const Context = createContext({} as ContextData)


export function ContextProvider({ children}: ContextProviderProps) {  
    
    
    const [data, setData] = useState([]);     
    

  return (
    <Context.Provider value={{
      data,
      }}>
      { children }
    </Context.Provider>
  )
}

