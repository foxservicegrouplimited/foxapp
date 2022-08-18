import groq from "groq";
import moment from "moment";
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";
import Layout from "../../../components/Office/Layout";
import client from "../../../lib/client";


export default function Guys({jobs}:any){
    const [selectedClient, setSelectedClient] = useState<string>('null');

    const [fromDate, setFromDate] = useState(new Date());
    const [toDate, setToDate] = useState(new Date());

    const from = moment(fromDate)
    const to = moment(toDate)

    const newArray = jobs.filter((job:any) => {
        return moment(job.dateStart) >= from && moment(job.dateStart) <= to}
    )

    const clientOptions: any = new Map([
        ...newArray.map((client:any) => [client.clientName])
    ]);

    const filteredClients = () => {
        if (!selectedClient) { return newArray; }
        return newArray.filter((client:any) => String(client.clientName) === selectedClient);
    };

    function getTotalHours(start: any, end: any){

        
        function roundDown(floating: number) {
            var rounded = Math.round(floating * 100) / 100;
            return rounded;
        }

        start = new Date(start).getTime() / (1000 * 3600);
        end = new Date(end).getTime() / (1000 * 3600)

        let total = roundDown(end - start);

        const remaining = total - Math.floor(total);
        const minutes = 60 * remaining;


        if(Math.round(minutes) > 1){
            return total
        }

        return Math.floor(total)

    }

    function numberTest(n:any) {
        var result = (n - Math.floor(n)) !== 0; 
        
        if (result)
            return Math.floor(n)+':30';
        else
            return Math.floor(n);
    }

    function getTotalAmount(dateStart:string, dateFinished:string, guysAmount=0, rate =0, saturdayRateFrom= 0, sundayRateFrom=0, sundayTo=0){

        const totalHour = getTotalHours(dateStart, dateFinished)

        const end = Number(moment(dateFinished).format("HH"))

        if(moment(dateFinished).format('dddd') === 'Sunday'){
           
            return (totalHour * guysAmount) * (2 * rate)
        }

        if(moment(dateFinished).format('dddd') === 'Saturday'){

            if(end > saturdayRateFrom){

                const timeAfter = getTotalHours(moment(dateFinished).set('hour', saturdayRateFrom).set('minutes', 0),dateFinished);
                const normalHours = totalHour - timeAfter
    
                const totalAmount = (normalHours * rate) + (timeAfter * (rate*1.5))
                
                return totalAmount * guysAmount
            }

            return (totalHour * guysAmount) * (1.5 * rate)
        }
        
        if(end > saturdayRateFrom && end < sundayRateFrom){

            const timeAfter = getTotalHours(moment(dateFinished).set('hour', saturdayRateFrom).set('minutes', 0),dateFinished);
            const normalHours = totalHour - timeAfter

            const totalAmount = (normalHours * rate) + (timeAfter * (rate*1.5))

            return totalAmount * guysAmount
        } else if(end > sundayRateFrom){

            const timeAfter = getTotalHours(moment(dateFinished).set('hour', saturdayRateFrom).set('minutes', 0),dateFinished);
            const timeAfterSunday = getTotalHours(moment(dateFinished).set('hour', sundayRateFrom).set('minutes', 0),dateFinished);
            const normalHours = totalHour - timeAfter

            const totalAmount = (normalHours * rate) + ((timeAfter- timeAfterSunday) * (rate*1.5)) + (timeAfterSunday * (rate*2))

            return totalAmount * guysAmount
            
        } else{
            return (totalHour*guysAmount)*rate
        }
    }
  
    return(
    <Layout>

        <div>
            <header className="flex flex-col gap-5 mb-4">
                <div>
                    <p className="text-xl py-2">Select Date</p>
                    <div className="sm:flex gap-2 ">
                        <p>From</p>
                        <DatePicker 
                        className="border-2 text-center rounded"
                        selected={fromDate} 
                        onChange={(date:Date) => setFromDate(date)} 
                        dateFormat="d/M/Y"/>

                        <p>To</p>
                        <DatePicker 
                        className="border-2 text-center rounded"
                        selected={toDate} 
                        onChange={(date:Date) => setToDate(date)}
                        dateFormat="d/M/Y"/>
                    </div>
                </div>

                <div>
                    <p className="text-xl py-2">Select Client</p>
                    <select
                        className="border-2 text-center rounded"
                        onChange={({ target }) => setSelectedClient(target.value)}
                    >
                        <option value=''>All Client</option>
                        {[...clientOptions].map(([id, name]) => (
                        <option key={id} value={id}>{id}</option>
                        ))}
                    </select>
                </div>
            </header>
            
            {filteredClients().length >= 1 ?
            <table className="table-auto w-full">
                <thead>
                    <tr className="text-xl">
                        <th>Date</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Job Details</th>
                        <th>Hours</th>
                        <th>Workers</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                {filteredClients().map(({_id ='', title='', dateStart='', dateFinished = '',guysAmount = 0, rate = 0, saturdayRateFrom= 0, sundayRateFrom=0, sundayTo=0})=>(
                
                <tr key={_id} className="text-center">
                    <td>{moment(dateStart).format("DD/MM")}</td>
                    <td>{moment(dateStart).format("HH:mm")}</td>
                    <td>{moment(dateFinished).format("HH:mm")}</td>
                    <td>{title}</td>
                    <td>{numberTest(getTotalHours(dateStart, dateFinished))}</td>
                    <td>{guysAmount}</td>
                    <td>£ {getTotalAmount(dateStart,dateFinished,guysAmount,rate,saturdayRateFrom, sundayRateFrom, sundayTo)}</td>
                </tr>
            ))}
                    
                </tbody>
            </table> :''}
             
        </div>
    </Layout>
)}

export async function getServerSideProps() {
    const jobs = await client.fetch(groq`
    *[_type == "job" && status == "done"] | order(dateStart desc){
      _id,
      title,
      dateStart,
      dateFinished,
      guysAmount,
      "clientName": client->name,
      "rate": client->rate,
      "saturdayRateFrom": client->saturdayRateFrom,
      "sundayRateFrom": client->sundayRateFrom,
      "sundayTo": client->sundayRateTo,
      "guys": guys[]->{name,phone,profileImage},
    }
    `)
    return {
      props: {
        jobs
      }
    }
  }