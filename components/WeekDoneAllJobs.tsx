import moment from "moment"
import CardDoneJob from "./Office/CardDoneJob"

type Props = {
    dayWeek: string
    seeWeek: string
    jobs:any[]
    fromDate: Date
    toDate:Date
  }

  
export default function WeekDoneJobs({jobs, dayWeek, seeWeek, fromDate, toDate}: Props){
    const firstDayOfWeek = moment().startOf('week').add(1, 'days');
    const firstDayOfLastWeek = moment().startOf('week').add(-6, 'days');
    const lastDayOfLastWeek = moment().startOf('week').add(1, 'days');


    const from = moment(fromDate)
    const to = moment(toDate)
    
    

    function getDatesToShow(start = '',day = ' '){
        const date = moment(start).format('dddd')
        
        if(seeWeek === 'Last Week'){
            if(moment(start) >= from && moment(start) <=to){
                if(date === day){
                    return start
                }
            }
        }

        if(seeWeek === 'This Week'){
            if(moment(start)>firstDayOfWeek){
                if(date === day){
                    return start
                }
            }
        }
        
      }

    return (
        <div>
            <p className='text-gray-400 text-xl font-normal border-b-2'>{dayWeek}</p>
            <div className='flex sm:flex-row flex-wrap py-2 gap-4'>
            {jobs.length > 0 && jobs.map(
            ({_id = '', supervisor, normalRate = '', dateStart = '',dateFinished='', title = '', address = '', postcode = '',guysAmount = 0, guys = [], imageClient =[] }) =>
              (dateStart === `${getDatesToShow(dateStart,`${dayWeek}`)}` &&
                    
                  <CardDoneJob 
                  id={_id}
                  key={_id} 
                  title={title} 
                  supervisor={supervisor}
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
