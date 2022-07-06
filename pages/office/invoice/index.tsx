import groq from "groq";
import moment from "moment";
import Layout from "../../../components/Office/Layout";
import client from "../../../lib/client";

export default function Invoice({jobs}:any){
    const from = moment('2022-06-27T06:00:00.000Z')
    const to = moment('2022-07-03T19:00:00.000Z')

    const newArray = jobs.filter((job:any) => {
        return moment(job.dateStart) >= from && moment(job.dateStart) <= to
    })
    // return {dateFormated,timeStart,timeFinished,title,guysAmount, amou
    console.log('esse',newArray)
    return(
    <Layout>
        <div>
        {jobs && newArray.map(({_id ='', title='', dateStart=''})=>(
            <div key={_id} className="flex gap-2">
                <h1>{title}</h1>
                <p>{dateStart}</p>
            </div>
        ))}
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
      "normalRate": client->normalRate,
      "saturdayRate": client->saturdayRate,
      "sundayRate": client->sundayRate,
    }
    `)
    return {
      props: {
        jobs
      }
    }
  }