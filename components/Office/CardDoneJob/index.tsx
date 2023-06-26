import { FaClock } from "react-icons/fa"
import moment from 'moment';
import client from '../../../lib/client'
import imageUrlBuilder from '@sanity/image-url'
import { useRouter } from "next/router";
import Tooltip from "@material-ui/core/Tooltip";

function urlFor (source:any) { return imageUrlBuilder(client).image(source)}
  
type CardProps = {
    id:string,
   
    
    title: string,
    address: string,
    postcode: string,
    guysAmount: number,
    guys: string[],
    imageClient: string[],
    dateStart: string,
    dateFinished: string,
    normalRate: string,
  }

export default function CardDoneJob({title, address, postcode, normalRate, guysAmount, dateStart,dateFinished, guys, imageClient, id}: CardProps){

    const timeStart = moment(dateStart).format('HH:mm')
    const timeFinished = moment(dateFinished).format('HH:mm')
    const dateFormated = moment(dateStart).format('DD/MM')

    const saturdayRate = 18.75

    
    function roundDown(floating: number) {
        var rounded = Math.round(floating * 100) / 100;
        return rounded;
    }
    
    const start = new Date(dateStart).getTime() / (1000 * 3600);
    const end = new Date(dateFinished).getTime() / (1000 * 3600)
    
    
    let total = roundDown(end - start);
    
    const remaining = total - Math.floor(total);
    const minutes = 60 * remaining;

    function getAmountToClient(){
        const day = moment(dateStart).format('dddd')
        const totalHour = Math.floor(total)
        const min = Math.round(minutes)
        const minute = 0.5

        const now = new Date(dateFinished)

        //Normal rate
        if(min > 1 && min <=59){
            const amount = ((totalHour + minute) * Number(saturdayRate))* guysAmount
            return {dateFormated,timeStart,timeFinished,title,guysAmount, amount}
        }else{
            const amount = (totalHour * Number(normalRate))*guysAmount
            return {dateFormated,timeStart,timeFinished,title,guysAmount, amount}
        }
        
        
    }
    
   // console.log("valor",getAmountToClient())
    



    const router = useRouter()
    const goToJob = (e:any) => {
        e.preventDefault()
        router.push(`https://adminfox.sanity.studio/desk/job;${id}`)
    }

    return (
        <div className="w-full h-full rounded overflow-hidden shadow-xl text-gray-700">
            <div >
                
                    <div className="flex justify-between">
                        <img className="w-32 cursor-pointer" onClick={goToJob} src={`${imageClient? urlFor(imageClient): 'nothing'}`} alt="Sunset in the mountains"/>

                         <div className="flex flex-col justify-around w-full px-3">
                            <div className="flex">                                
                                <div className="w-full">
                                    <h1 className="font-bold text-xl">{title}</h1>
                                    <p className=" text-sm">{address}</p>
                                </div>
                                
                            </div>  
                            <div className="flex flex-row ">
                                <span className="font-thin text-xl">{dateFormated}</span>
                                <div className="flex flex-wrap h-16 gap-1 p-2 w-full overflow-auto justify-end items-center">
                                    <div className="bg-orange-200 flex w-8 h-6 mx-2 rounded-3xl items-center content-center justify-center">
                                        <span className="self-center text-orange-500 text-sm font-bold">{guysAmount}</span>
                                    </div>
                                {guys.length > 0 && guys.map(({ name, profileImage}: any)=>
                                (   <div key={name + 1}>
                                        <Tooltip
                                            title={name}
                                            placement="top"
                                        >
                                            <img 
                                            key={name} 
                                            className="w-10 h-10 rounded-full border border-orange-500" 
                                            src={`${profileImage? 
                                            urlFor(profileImage):'/noProfileImage.png'}`} 
                                            alt={name}/>
                                        </Tooltip>
                                   
                                    </div>
                                ))}
                                </div>
                                
                            </div> 
                            

                        </div> 
                                <div className="flex flex-col justify-between text-right pr-1">
                                    <div className="">
                                        <p className="font-light text-xs">Started</p>
                                        <p className="text-sm font-semibold">{timeStart.toLowerCase()}</p>
                                    </div>
                                    <div className="">
                                        <p className="font-light text-xs">Finished</p>
                                        <p className="text-sm font-semibold">{timeFinished.toLowerCase()}</p>
                                    </div>
                                    <div className="flex flex-col bg-orange-200 rounded p-1 justify-center items-center">
                                        <p className="font-light text-xs">Total</p>
                                        <p className="text-sm font-semibold text-orange-700 flex items-center text-center">
                                            {Math.floor(total)} <span className="text-xs pr-1">{Math.round(minutes) > 1 && ':30'}</span><span className="text-xs"><FaClock/></span></p>
                                    </div>
                                </div> 
                    </div>
    
                 
            </div>
        </div>
  
    )
}