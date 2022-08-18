import type { NextPage } from 'next'

import "react-datepicker/dist/react-datepicker.css";
import groq from 'groq'
import client from '../../../../lib/client'
import Layout from '../../../../components/Office/Layout'
import moment from 'moment'
import { useState } from 'react'
import WeekDoneJobs from '../../../../components/WeekDoneAllJobs'
import ReactDatePicker from 'react-datepicker'

const Old: NextPage = ({jobs}:any) => {
  const [week, setWeek] = useState('This Week')

  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());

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
                    <p className="text-xl py-2">Select Date</p>
                    <div className="sm:flex gap-2 ">
                        <p>From</p>
                        <ReactDatePicker 
                        className="border-2 text-center rounded"
                        selected={fromDate} 
                        onChange={(date:Date) => setFromDate(date)} 
                        dateFormat="d/M/Y"/>

                        <p>To</p>
                        <ReactDatePicker 
                        className="border-2 text-center rounded"
                        selected={toDate} 
                        onChange={(date:Date) => setToDate(date)}
                        dateFormat="d/M/Y"/>
                    </div>
                </div>
          <div>
            <WeekDoneJobs jobs={jobs} dayWeek={'Monday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Tuesday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Wednesday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Thursday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Friday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Saturday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
            <WeekDoneJobs jobs={jobs} dayWeek={'Sunday'} seeWeek={week} toDate={toDate} fromDate={fromDate}/>
          </div>
        </>
    </Layout>)
}

export default Old

export async function getServerSideProps() {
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
