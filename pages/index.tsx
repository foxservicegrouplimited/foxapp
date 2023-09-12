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
    <div className="flex min-h-screen flex-col py-2 bg-black text-white">
 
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
      <section className="mt-20 px-8 text-center">
        <h2 className="text-6xl font-bold p-8">Who We Are</h2>
        <p>
          Established in London, Fox Service Group Limited proudly stands as the go-to choice for industry leaders 
          such as Apple, Google, and L'Oréal for premium office furniture installation. With over six years in the fray, 
          we're committed to delivering flawless solutions in installations, office moves, and furniture removals.
        </p>
      </section>
      <section className="pb-32 pt-10 px-8 text-center">
        <h2 className="text-3xl font-bold p-8">Our Mission</h2>
        <p>
        To empower businesses in transforming their offices, all while eliminating any additional fuss. 
        We value our team and assure commitment to deadlines, ensuring each project is executed with efficiency 
        and excellence.
        </p>
      </section>
      <section className="py-20 px-8 bg-white text-black flex flex-col lg:flex-row gap-8">
        <h2 className="text-6xl font-bold mb-4 text-center py-10 text-orange ">Services</h2>
        <div className="max-w-sm mx-auto p-8 bg-gray-100 rounded-xl shadow-md space-y-4 sm:flex sm:items-center sm:py-4 sm:space-y-0 sm:space-x-6">
        <div className='text-center flex justify-center'>
          <Image src="/drill.svg" width={220} height={220} alt="Background" />
        </div>
         <div className="text-center space-y-2 sm:text-left">
            <div className="space-y-0.5">
              <p className="text-lg text-black font-semibold">Furniture Installation</p>
              <p className="text-gray-500 font-medium">We pay careful attention to details, 
              ensuring quality installation while avoiding damage to walls and property.</p>
            </div>
          </div>
        </div>
        <div className="max-w-sm mx-auto p-8 bg-gray-100 rounded-xl shadow-md space-y-4 sm:flex sm:items-center sm:py-4 sm:space-y-0 sm:space-x-6">
        <div className='text-center flex justify-center'>
          <Image src="/truck-svgrepo-com.svg" width={220} height={220} alt="Truck" />
        </div>
         <div className="text-center space-y-2 sm:text-left">
            <div className="space-y-0.5">
              <p className="text-lg text-black font-semibold">Office Relocation</p>
              <p className="text-gray-500 font-medium">We make office moves smooth, 
              taking the stress out of relocating.</p>
            </div>
          </div>
        </div>
        <div className="max-w-sm mx-auto p-8 bg-gray-100 rounded-xl shadow-md space-y-4 sm:flex sm:items-center sm:py-4 sm:space-y-0 sm:space-x-6">
          <div className='text-center flex justify-center'>
            <Image src="/box.svg" width={220} height={220} alt="Truck" />
          </div>
          <div className="text-center space-y-2 sm:text-left">
            <div className="space-y-0.5">
              <p className="text-lg text-black font-semibold">Furniture Removal</p>
              <p className="text-gray-500 font-medium">Safe and efficient furniture removal services to meet your needs.</p>
            </div>
          </div>
        </div>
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



  
