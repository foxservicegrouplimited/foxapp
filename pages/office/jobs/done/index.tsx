import type { NextPage } from 'next'
import WeekDoneJobs from '../../../../components/Office/WeekDoneJobs'
import groq from 'groq'
import client from '../../../../lib/client'
import Layout from '../../../../components/Office/Layout'
import { useEffect, useState } from 'react'
import imageUrlBuilder from '@sanity/image-url'

const Done: NextPage = ({ jobs }:any) => {
  const [week, setWeek] = useState('This Week')
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [showGuys, setShowGuys] = useState(false);

  useEffect(() => {
    handleWeekChange(week);
  }, [week]);

  const handleWeekChange = (selectedWeek: string) => {
    setWeek(selectedWeek);
    // Atualizar startDate e endDate com base na semana selecionada
    if (selectedWeek === 'This Week') {
      const today = new Date();
      const currentDay = today.getDay() || 7; // 0 (Sunday) to 6 (Saturday)
      const currentWeekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - currentDay + 1);
      const currentWeekEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate() + (7 - currentDay));
      setStartDate(currentWeekStart);
      setEndDate(currentWeekEnd);
    } else if (selectedWeek === 'Last Week') {
      const today = new Date();
      const currentDay = today.getDay() || 7; // 0 (Sunday) to 6 (Saturday)
      const lastWeekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - currentDay - 6);
      const lastWeekEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate() - currentDay);
      setStartDate(lastWeekStart);
      setEndDate(lastWeekEnd);
    }
  };

  // Filtrar os trabalhos com base nas datas de início e fim
  const filteredJobs = jobs.filter((job: any) => {
    const jobStartDate = new Date(job.dateStart);
    return jobStartDate >= startDate && jobStartDate <= endDate;
  });

  const uniqueWorkers = getUniqueWorkersFromJobs(filteredJobs);

  const handleShowGuys = ()=>{
    setShowGuys(!showGuys)
  }

  return (
    <Layout>
      
        <>
          <header className='flex justify-between'>
            <p className='text-gray-500 text-sm'>JOBS DONE {week === 'This Week'?week.toUpperCase():week.toUpperCase()}</p>
            <a className='cursor-pointer text-orange-500' onClick={() => setWeek(`${week === 'This Week'?'Last Week':'This Week'}`)}>
               {week === 'This Week'?'see jobs last week →':'← back'}
            </a>
          </header>
          <div 
          className='boder rounded-md p-2 bg-slate-100 sm:max-w-md cursor-pointer'
          onClick={handleShowGuys}
          >
            <div className='flex justify-between font-bold text-gray-600'>
              <p className=''>Workers this week</p>
              <p>x{uniqueWorkers.length}</p>
            </div>
            {showGuys && 
            <ul className='border-t mt-2'>
              {uniqueWorkers.map((worker: any)=>(
                <li key={worker.name}>
                  <div className='flex p-2 items-center'>
                  <img 
                    key={worker.name} 
                    className="w-10 h-10 rounded-full border border-orange-500 mr-2" 
                    src={`${worker.profileImage? 
                    urlFor(worker.profileImage):'/noProfileImage.png'}`} 
                    alt={worker.name}/>
                   <p>{worker.name}</p>
                  </div>
                </li>
              ))}
            </ul>}
          </div>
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

function getUniqueWorkersFromJobs(jobs: any[]): Worker[] {
  const workersMap = new Map<string, Worker>();

  for (const job of jobs) {
    const workers = job.guys;

    if (workers) {
      for (const worker of workers) {
        if (!workersMap.has(worker.name)) {
          workersMap.set(worker.name, worker);
        }
      }
    }
  }

  const uniqueWorkers = Array.from(workersMap.values()).sort((a: any, b: any) =>
    a.name.localeCompare(b.name)
  );

  return uniqueWorkers;
}

function urlFor (source:any) { return imageUrlBuilder(client).image(source)}