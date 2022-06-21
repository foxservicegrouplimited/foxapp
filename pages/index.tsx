import type { NextPage } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { FaBars } from 'react-icons/fa'
import Footer from '../components/Footer'

const Home: NextPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2 bg-black text-white">
      <Link href="/office">
        <a className='cursor-pointer fixed top-4 right-4 text-2xl text-orange'><FaBars/></a>
      </Link>
      <Head>
        <title>Fox Install LTD</title>
        <link rel="icon" href="/favicon.png" />

        <meta
          name="description"
          content="We do your installations"
        />
        <meta
          property="og:image"
          content="/favicon.png"
        />
        <meta name="og:title" content="Fox Install"/>
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <main className="flex w-full flex-1 flex-col items-center justify-center px-20 text-center">
      <p className="py-4 sm:mb-10 sm:text-2xl text-gray-300">
          Welcome to
        </p>
        <div className='flex flex-col items-center sm:flex-row'>
          <div className='w-32'>
            <Image src="/favicon.png" alt="Vercel Logo" width={72} height={72} />
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold">
            <span className='text-orange'>Fox</span> Install{' '}
          </h1>
        </div>
      </main>
      <Footer/>
    </div>
  )
}

export default Home
