import type { NextPage } from 'next'
import Card from '../../../../components/Office/CardOpenJob'
import groq from 'groq'
import client from '../../../../client'
import Layout from '../../../../components/Office/Layout'

const Done: NextPage = ({ jobs }:any) => {

  console.log(jobs)
    
  return (
    <Layout>
        <>
          <p className='text-gray-500 text-xs'>NOW JOBS</p>
          <div className='flex sm:flex-row flex-wrap py-6 gap-5'>
          
          {jobs.length > 0 && jobs.map(
            ({ _id = '', dateStart = '', title = '', address = '', postcode = '', details = '', contactName = '', contactNumber='',guysAmount = 0, guys=[], imageClient =[] }) =>
             (
              dateStart === '2022-06-20T06:30:39.680Z' && 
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
              imageClient={imageClient}
              guys={guys}/>
             
              
              ))}
          </div>

    </>
    </Layout>)
}

export default Done

export async function getStaticProps() {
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
    "contactName": contact->name,
    "contactNumber": contact->phone,
    "guys": guys[]->{name,phone,profileImage}
  }
  `)
  return {
    props: {
      jobs
    }
  }
}
