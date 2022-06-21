import useSWR, { SWRConfig } from 'swr'

import type { NextPage } from 'next'
import Card from '../../../../components/Office/CardDoneJob'
import groq from 'groq'
import client from '../../../../client'
import Layout from '../../../../components/Office/Layout'

const Done: NextPage = ({ fallback }:any) => {

    
  return (
    <Layout>
        <>
          <p className='text-gray-500 text-xs'>NOW JOBS</p>
          <div className='flex sm:flex-row flex-wrap py-6 gap-5'>
          
          {/* {jobs.length > 0 && jobs.map(
          ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guysName = [], guysPhone = [], imageClient =[] }) =>
             (
              <Card 
              id={_id}
              key={_id} 
              title={title} 
              postcode={postcode} 
              address={address}
              guysAmount={guysAmount}
              dateStart={dateStart}
              guysName={guysName}
              imageClient={imageClient}
              guysPhone={guysPhone}
              dateFinished={dateFinished}
          
              />
            )
        )} */}
          </div>

    </>
    </Layout>)
}

export default Done

export async function getStaticProps() {

  const jobs = await client.fetch(groq`
  *[_type == "job" && status == "done"] | order(dateStart desc){
    _id,
    title,
    address,
    postcode,
    dateStart,
    dateFinished,
    guysAmount,
    guyType,
    status,
    "guysName": guys[]->name,
    "guysPhone": guys[]->phone,
    "guysImage": guys[]->profileImage,
    "imageClient": client->image
  }
  `)
  return {
    props: {
      
    }
  }
}
