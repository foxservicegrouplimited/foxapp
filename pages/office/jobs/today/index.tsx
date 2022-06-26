import type { NextPage } from 'next'
import Card from '../../../../components/Office/CardTodayJob'
import groq from 'groq'
import client from '../../../../lib/client'
import Layout from '../../../../components/Office/Layout'
import moment from 'moment'
import { useState } from 'react'


const Done: NextPage = ({ jobs }:any) => {

  console.log('quepegs',jobs)

  const filtered = jobs.filter((job : any) => {
    return job._id === '1zLL0gbc2w959Fb41fHMco';
  });

  let data = {
    ...filtered[0],
    _type: 'job',
    _id: '1zLL0gbc2w959Fb41fHMco',
    title: 'inv ok',
    // address: 'rua alagoas',
    // postcode: 'seila',
    status: 'open',
    // dateFinished: '2022-06-23T21:32:00.000Z',
    // guysAmount:5,
}

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState(false)

   async function handleSubmit(){
    setIsSubmitting(true)

    let response

    try {
      response = await fetch('/api/updateJob', {
        method: 'POST',
        body: JSON.stringify(data)
      })
      setIsSubmitting(false)
      setHasSubmitted(true)
    } catch (err) {
      
    }
  }

  if (isSubmitting) {
     console.log('enviado')
  }
  if (hasSubmitted) {
    return (
    <>
      <h3>Thanks for your comment!</h3>
    
    </>)
  }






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
            ({ _id = '', dateStart = '', dateFinished = '', title = '', address = '', postcode = '', details = '', contactName = '', contactNumber='',guysAmount = 0, guys=[], imageClient =[] }) =>
             (
             
              dateStart === `${qual(dateStart)}` && 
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
              dateFinished={dateFinished}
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
  *[_type == "job" ] | order(publishedAt desc){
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
