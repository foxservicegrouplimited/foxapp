import type { NextPage } from 'next'
import Card from '../../../../components/Office/CardOpenJob'
import groq from 'groq'
import client from '../../../../client'
import Layout from '../../../../components/Office/Layout'
import moment from 'moment'
const Done: NextPage = ({ jobs }:any) => {

    function qual(source = ''){
      const date = moment(source).format('DD-MM-YYYY')
      const now = moment().format('DD-MM-YYYY')

      if(date === now){
        
        return source
      }else{
        return
      }
      
      
    }

  return (
    <Layout>
        <>
          <p className='text-gray-500 text-xs'>NOW JOBS</p>
          <div className='flex sm:flex-row flex-wrap py-6 gap-5'>
          
          {jobs.length > 0 && jobs.map(
            ({ _id = '', dateStart = '', title = '', address = '', postcode = '', details = '', contactName = '', contactNumber='',guysAmount = 0, guys=[], imageClient =[] }) =>
             (
             
              dateStart === `${qual(dateStart)}` && 
              <Card 
              clientName={'clientName'}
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
