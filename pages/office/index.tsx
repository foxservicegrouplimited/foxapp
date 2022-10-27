import type { NextPage } from 'next'
import Card from '../../components/Office/CardOpenJob'
import groq from 'groq'
import client from '../../lib/client'
import Layout from '../../components/Office/Layout'

const Office: NextPage = ({jobs}:any) => {
  return (
    <Layout>
  
        <>
          <p className='text-gray-500 text-xs'>OPEN JOBS</p>
          <div className='flex flex-wrap sm:max-w-6xl py-6 gap-5'>
            {jobs.length > 0 && jobs.map(
            ({ _id = '', clientName = '', dateStart = '', title = '', address = '', postcode = '', details = '', contactName = '', contactNumber='',guysAmount = 0, guys=[], imageClient =[], workers = [] }) =>
             (
              <Card 
              clientName={clientName}
              key={_id} 
              id={_id}
              title={title} 
              postcode={postcode} 
              address={address} 
              details={details} 
              contactName={contactName}
              contactNumber={contactNumber}
              guysAmount={guysAmount}
              dateStart={dateStart}
              imageClient={imageClient}
              workers={workers}
              guys={guys}/>))}
          </div>

    </>
    </Layout>)
}

export default Office

export async function getServerSideProps() {
  
  const jobs = await client.fetch(groq`
  *[_type == "job" && status == "open"] | order(publishedAt desc){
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
    "imageClient": client->image,
    "clientName": client->name,
    "contactName": contact->name,
    "contactNumber": contact->phone,
    "guys": guys[]->{name,phone,profileImage},
    "workers": guys[]->{name,phone}
  }
  `)
  return {
    props: {
      jobs
    }
  }
}
