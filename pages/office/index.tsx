import type { NextPage } from 'next'
import Card from '../../components/Office/CardOpenJob'
import groq from 'groq'
import client from '../../client'
import Layout from '../../components/Office/Layout'

const Office: NextPage = ({jobs}:any) => {
  return (
    <Layout>
  
        <>
          <p className='text-gray-500 text-xs'>OPEN JOBS</p>
          <div className='flex sm:flex-row flex-col py-6 gap-5'>
          {jobs.length > 0 && jobs.map(
          ({_id = '', dateStart = '', title = '', address = '', postcode = '', details = '', contactName = '', contactNumber='',guysAmount = 0, guysName = [], guysPhone = [], imageClient =[] }) =>
             (
              <Card 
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
              guysName={guysName}
              imageClient={imageClient}
              guysPhone={guysPhone}
          
              />
            )
        )}
          </div>

    </>
    </Layout>)
}

export default Office

export async function getStaticProps() {
  const jobs = await client.fetch(groq`
  *[_type == "job" && status == "open"]{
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
    "imageClient": client->image
  }
  `)
  return {
    props: {
      jobs
    },
    revalidate: 1,
  }
}
