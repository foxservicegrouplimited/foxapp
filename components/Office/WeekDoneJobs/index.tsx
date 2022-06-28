import moment from "moment"
import Card from "../CardDoneJob";

type Props = {
    dayWeek: string
    seeWeek: string
    jobs:any[]
  }

  
export default function WeekDoneJobs({jobs, dayWeek, seeWeek}: Props){
    const firstDayOfWeek = moment().startOf('week').add(1, 'days');
    const firstDayOfLastWeek = moment().startOf('week').add(-6, 'days');
    const lastDayOfLastWeek = moment().startOf('week').add(1, 'days');
    

    function getDatesToShow(start = '',day = ' '){
        const date = moment(start).format('dddd')
        
        if(seeWeek === 'Last Week'){
            if(moment(start) >= firstDayOfLastWeek && moment(start) <=lastDayOfLastWeek){
                if(date === day){
                    return start
                }else{
                    return
                }
            }
        }

        if(seeWeek === 'This Week'){
            if(moment(start)>=firstDayOfWeek){
                if(date === day){
                    return start
                }else{
                    return
                }
            }
        }
        
      }

    return (
        <div className='py-4'>
            <p className='text-gray-400 text-xl font-normal border-b-2'>{dayWeek}</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', normalRate = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${getDatesToShow(dateStart,`${dayWeek}`)}` &&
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
                  normalRate = {normalRate}
                  /> 
                )
              )}
              
            </div>
          </div>
    )
}
