import type { NextPage } from 'next'
import Card from '../../../../components/Office/CardDoneJob'
import groq from 'groq'
import client from '../../../../lib/client'
import Layout from '../../../../components/Office/Layout'
import moment from 'moment'

const Done: NextPage = ({jobs}:any) => {
  const firstDay = moment().startOf('week').add(1, 'days');
  function qual(start = '',day = ' '){
    
    const date = moment(start).format('dddd')

   if(moment(start)>=firstDay){
    if(date === day){
      return start
    }else{
      return
    }
    
   }

  }

  console.log(firstDay)
  return (
    <Layout>
      
        <>
          <p className='text-gray-500 text-xs'>DONE JOBS</p>
          <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>Monday</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${qual(dateStart,'Monday')}` &&
                  <Card 
                  id={_id}
                  key={_id} 
                  title={title} 
                  postcode={postcode} 
                  address={address}
                  guysAmount={guysAmount}
                  dateStart={dateStart}
                  imageClient={imageClient}
                  guys={guys}
                  dateFinished={dateFinished}
                  /> 
                )
              )}
              
            </div>
          </div>
          <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>Tuesday</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${qual(dateStart,'Tuesday')}` &&
                  <Card 
                  id={_id}
                  key={_id} 
                  title={title} 
                  postcode={postcode} 
                  address={address}
                  guysAmount={guysAmount}
                  dateStart={dateStart}
                  imageClient={imageClient}
                  guys={guys}
                  dateFinished={dateFinished}
                  />
                )
              )}
            </div>
          </div>
          <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>Wednesday</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${qual(dateStart,'Wednesday')}` &&
                  <Card 
                  id={_id}
                  key={_id} 
                  title={title} 
                  postcode={postcode} 
                  address={address}
                  guysAmount={guysAmount}
                  dateStart={dateStart}
                  imageClient={imageClient}
                  guys={guys}
                  dateFinished={dateFinished}
                  />
                )
              )}
            </div>
          </div>
          <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>Thursday</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${qual(dateStart,'Thursday')}` &&
                  <Card 
                  id={_id}
                  key={_id} 
                  title={title} 
                  postcode={postcode} 
                  address={address}
                  guysAmount={guysAmount}
                  dateStart={dateStart}
                  imageClient={imageClient}
                  guys={guys}
                  dateFinished={dateFinished}
                  />
                )
              )}
            </div>
          </div>
          <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>Friday</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${qual(dateStart,'Friday')}` &&
                  <Card 
                  id={_id}
                  key={_id} 
                  title={title} 
                  postcode={postcode} 
                  address={address}
                  guysAmount={guysAmount}
                  dateStart={dateStart}
                  imageClient={imageClient}
                  guys={guys}
                  dateFinished={dateFinished}
                  />
                )
              )}
            </div>
          </div>
          <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>Saturday</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${qual(dateStart,'Saturday')}` &&
                  <Card 
                  id={_id}
                  key={_id} 
                  title={title} 
                  postcode={postcode} 
                  address={address}
                  guysAmount={guysAmount}
                  dateStart={dateStart}
                  imageClient={imageClient}
                  guys={guys}
                  dateFinished={dateFinished}
                  />
                )
              )}
            </div>
          </div>
          <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>Sunday</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${qual(dateStart,'Sunday')}` &&
                  <Card 
                  id={_id}
                  key={_id} 
                  title={title} 
                  postcode={postcode} 
                  address={address}
                  guysAmount={guysAmount}
                  dateStart={dateStart}
                  imageClient={imageClient}
                  guys={guys}
                  dateFinished={dateFinished}
                  />
                )
              )}
            </div>
          </div>

    </>
    </Layout>)
}

export default Done

export async function getServerSideProps() {
  const jobs = await client.fetch(groq`
  *[_type == "job" && status == "done" && dateTime(dateStart) > dateTime(now()) - 60*60*24*7] | order(dateStart desc){
    _id,
    title,
    address,
    postcode,
    dateStart,
    dateFinished,
    guysAmount,
    guyType,
    status,
    "imageClient": client->image,
    "guys": guys[]->{name,phone,profileImage}
  }
  `)
  return {
    props: {
      jobs
    }
  }
}
