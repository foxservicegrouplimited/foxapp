import type { NextPage } from 'next'
import WeekDoneJobs from '../../../../components/Office/WeekDoneJobs'
import groq from 'groq'
import client from '../../../../lib/client'
import Layout from '../../../../components/Office/Layout'
import moment from 'moment'
import { useState } from 'react'

const Done: NextPage = ({jobs}:any) => {

  const [week, setWeek] = useState('This Week')
  return (
    <Layout>
      
        <>
          <header className='flex justify-between'>
            <p className='text-gray-500 text-sm'>JOBS DONE {week === 'This Week'?week.toUpperCase():week.toUpperCase()}</p>
            <a className='cursor-pointer text-orange-500' onClick={() => setWeek(`${week === 'This Week'?'Last Week':'This Week'}`)}>
               {week === 'This Week'?'see jobs last week →':'← back'}
            </a>
          </header>
          <div>
            <WeekDoneJobs jobs={jobs} dayWeek={'Monday'} seeWeek={week}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Tuesday'} seeWeek={week}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Wednesday'} seeWeek={week}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Thursday'} seeWeek={week}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Friday'} seeWeek={week}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Saturday'} seeWeek={week}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Sunday'} seeWeek={week}/>
          </div>
        </>
    </Layout>)
}

export default Done

export async function getServerSideProps() {
  const jobs = await client.fetch(groq`
  *[_type == "job" && status == "done" && dateTime(dateStart) > dateTime(now()) - 60*60*24*15] | order(dateStart desc){
    _id,
    supervisor,
    title,
    address,
    postcode,
    dateStart,
    dateFinished,
    guysAmount,
    guyType,
    status,
    "imageClient": client->image,
    "normalRate": client->normalRate,
    "guys": guys[]->{name,phone,profileImage}
  }
  `)
  return {
    props: {
      jobs
    }
  }
}
