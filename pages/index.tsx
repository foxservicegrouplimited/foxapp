import type { NextPage } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { FaBars } from 'react-icons/fa'
import Footer from '../components/Footer'

import ButtonAction from '../components/ButtonAction';


const Home: NextPage = () => {
  return (
  <div>
    <Head>
        <title>Fox Install</title>
        <link rel="icon" href="/favicon.png" />

        <meta 
        name="description" 
        content="Fox Install: Precision office furniture installations and relocations across Europe. 
        Trusted by top brands like Apple and Google. Transforming spaces, ensuring quality and efficiency." />

        <meta
          property="og:image"
          content="/favicon.png"
        />
        <meta name="og:title" content="Fox Install"/>
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <header className="bg-black text-white p-4 sm:px-20 px-6 flex justify-between z-50 w-full fixed">
        <div className='flex items-center flex-row'>
          <div className='sm:w-20 w-16'>
            <Image src="/favicon.png" alt="Vercel Logo" width={82} height={72} />
          </div>
          <div className='p-2 flex flex-col'>
            <h1 className="text-xl sm:text-4xl font-bold">
              <span className='text-orange'>Fox</span> Install
            </h1>
            <p className="italic text-orange">Less Talk, More Work</p>
          </div>
        </div>
        <div className='invisible sm:visible w-0 sm:w-44 flex'>
          <ButtonAction 
              label="Request a Quote" 
              onClick={() => console.log("Button clicked!")}
          />
        </div>
      </header>
    <div className="flex min-h-screen flex-col py-2 bg-gray-900 text-white">
 
      <main className="flex flex-col items-end justify-center min-h-screen w-full px-4 md:px-20 p-6">
        <div className='bg-black z-10 flex flex-col w-full md:w-1/2 p-6 md:p-20 rounded-lg bg-opacity-80 '>
        <div className='flex flex-col md:items-center md:flex-row'>
          <div className='flex flex-col'>
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className='text-orange'>Fox</span> Install
            </h1>
          </div>
        </div>
          <h1 className='text-2xl py-6 font-bold'>EXCELLENCE IN OFFICE EVOLUTIONS</h1>
          <p className='leading-relaxed'>
          Specialists in furniture installations and office transitions across the UK and Europe. 
          We're the trusted partner for industry leaders, delivering with meticulous precision and 
          unwavering passion.
          </p>
          <div className='pt-10'>
                <ButtonAction 
                  label="Request a Quote" 
                  onClick={() => console.log("Button clicked!")}
              />
          </div>
          
        </div>   
      </main>
    <Image src="/bg.jpeg" layout="fill" objectFit="cover" alt="Background" />
      <section className="my-10 px-8">
        <h2 className="text-2xl font-bold mb-4">Services</h2>
        <ul className="space-y-4">
          <li>
            <h3 className="font-semibold">Furniture Installation</h3>
            <p>We pay careful attention to details, ensuring quality installation while avoiding damage to walls and property.</p>
          </li>
          <li>
            <h3 className="font-semibold">Office Relocation</h3>
            <p>We make office moves smooth, taking the stress out of relocating.</p>
          </li>
          <li>
            <h3 className="font-semibold">Furniture Removal</h3>
            <p>Safe and efficient furniture removal services to meet your needs.</p>
          </li>
        </ul>
      </section>
      <section className="my-10 px-8">
        <h2 className="text-2xl font-bold mb-4">Major Clients</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Add logos or names of major clients here */}
        </ul>
      </section>

      <section id="contact-form" className="my-10 px-8">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <form>
          {/* Form elements here. Use Next.js API routes or any backend for handling form submission */}
        </form>
      </section>

      <section className="my-10 px-8">
        <h2 className="text-2xl font-bold mb-4">Locations We've Served</h2>
        {/* Integrate map showing points of previous projects */}
      </section>
      <Footer/>
    </div>
    </div>)
}

export default Home
