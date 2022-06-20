import type { NextPage } from 'next'
import Head from 'next/head'
import Card from '../../components/Card'
import Header from '../../components/Header'
import groq from 'groq'
import client from '../../client'


const Office: NextPage = ({jobs}:any) => {


  return (<>
    <Header/>
    
      <Head>
        <title>Office</title>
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
       
      <main className='flex md:pt-16'>
        <nav className='bg-gray-200 md:w-80 md:h-screen md:relative w-full fixed bottom-0'>
          <ul className='text-cyan-900 flex md:flex-col content-center p-8 md:fixed'>
           <li>Menu</li>
           <li>Menu 1</li>
           <li>Menu 2</li>
          </ul>
        </nav>
        <section className='p-6 w-full'>
          <p className='text-gray-500 text-xs'>OPEN JOBS</p>
          <div className='flex md:flex-row flex-col py-6 gap-5'>
          {jobs.length > 0 && jobs.map(
          ({_id = '', dateStart = '', title = '', address = '', postcode = '', details = '', contactName = '', contactNumber='',guysAmount = 0, guysName = [], guysPhone = [] }) =>
             (
              <Card 
              key={_id} 
              title={title} 
              postcode={postcode} 
              address={address} 
              details={details} 
              contactName={contactName}
              contactNumber={contactNumber}
              guysAmount={guysAmount}
              dateStart={dateStart}
              guysName={guysName}

              guysPhone={guysPhone}
          
              />
            )
        )}
          </div>
        </section>
      </main>

    </>)
}

export default Office

export async function getServerSideProps() {
  const jobs = await client.fetch(groq`
  *[_type == "job"]{
    _id,
    title,
    address,
    postcode,
    dateStart,
    dateFinished,
    details,
    guysAmount,
    guyType,
    status,
    "contactName": contact->name,
    "contactNumber": contact->phone,
    "guysName": guys[]->name,
    "guysPhone": guys[]->phone,
    "guysImage": guys[]->profileImage,
    "clientImage": client->image
  }
  `)
  return {
    props: {
      jobs
    }
  }
}
