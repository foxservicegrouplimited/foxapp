import type { NextPage } from 'next'
import Head from 'next/head'
import Image from 'next/image'

const Home: NextPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <Head>
        <title>Fox Install</title>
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
      <p className="mt-3 text-2xl">
          Welcome to
        </p>

        <h1 className="text-6xl font-bold">
          Fox Install{' '}
          <Image src="/favicon.png" alt="Vercel Logo" width={72} height={72} />
        </h1>

      </main>

      <footer className="flex h-24 w-full items-center justify-center border-t">
        <a
          className="flex items-center justify-center gap-2"
          href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by Fox Install{' '}
          <Image src="/favicon.png" alt="Vercel Logo" width={15} height={15} />
        </a>
      </footer>
    </div>
  )
}

export default Home
