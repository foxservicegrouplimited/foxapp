import Header from "../../Header";
import Navbar from "../Navbar";
import React, { ReactElement } from 'react';

interface AuxProps {
  children: React.ReactNode;
}

export default function Layout({ children }: AuxProps): ReactElement | null {
  return (
    <>
      <Header/>
      <main className='flex md:pt-16'>
        <Navbar/>
        <section className='sm:p-6 p-2 w-full mb-20 min-h-screen'>
          {children}
        </section>
      </main>
    </>
  );
}
