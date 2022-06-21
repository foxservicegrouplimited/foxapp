import { ReactChild, ReactChildren } from "react";
import Header from "../../Header";
import Navbar from "../Navbar";

interface AuxProps {
  children: ReactChild | ReactChildren;
}

export default function Layout({ children } : AuxProps ) {
    return (
      <>
        <Header/>
        <main className='flex md:pt-16'>
          <Navbar/>
          <section className='p-6 w-full mb-20 min-h-screen'>
            {children}
          </section>
        </main>
      </>
    )
  }