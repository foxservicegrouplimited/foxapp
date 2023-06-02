import { FaClock } from "react-icons/fa"

import moment from 'moment';
import 'moment-timezone';
import client from '../../../lib/client'

import imageUrlBuilder from '@sanity/image-url'
import { useRouter } from "next/router";


function urlFor (source:any) {
    return imageUrlBuilder(client).image(source)
  }
  
type CardProps = {
    id:string,
    title: string,
    address: string,
    postcode: string,
    details: string,
    guysAmount: number,
    guys: string[],
    imageClient: string[],
    clientName: string,
     workers: string[],
    contactName: string,
    contactNumber: string,
    dateStart: string,

  }

  
export default function CardOpenJob({title, clientName, address,postcode,details, contactName, contactNumber, guysAmount, dateStart, guys, imageClient, workers, id}: CardProps){

    
    const timeStart = moment(dateStart).tz("Europe/London").format('LT')
    const date = moment(dateStart).format('DD/MM')
    const day =  moment(dateStart).format('dddd')

    const router = useRouter()
   
    var names = workers.map(function(item) {
        return "%0A"+item['name'as any]+"%20"+"0"+item['phone'as any];
      });

    var alertDetails = () => {

        if(details){
            return `‼️%20${details}%20‼️`
        } else {
            return ''
        }
        
    }
    
    const changeStatus = (time: any) => {
        console.log(time)
        if(time != moment().format('DD/MM')){
            console.log('e diferente')
            return "bg-blue-500"
        }else{
            return "bg-emerald-500"
        } 

    }

    const goToJob = (e:any) => {
        e.preventDefault()
        router.push(`https://adminfox.sanity.studio/desk/job;${id}`)
    }
    const sendMessage = (phone:any) => {
        
        router.push(`https://api.whatsapp.com/send?phone=44${phone}&text=🄵🄾🅇%20🦊%0ADetails%20for%20${day}%20${date}%0AStart%20time%20${timeStart}%0A%0A🏢%20${title}%0A${address}%0A${postcode}%0A%0A${alertDetails()}%0A%0AContact:%0A${contactName}%0A${contactNumber}%0A%0A${guysAmount}x%20Guys${names}`)
    }

    return (
        <div className=" sm:w-80 w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-orange-100 text-gray-700">
            <div className={`${changeStatus(date)}`}>
                <div className="flex justify-between px-2 py-1 items-center text-white font-semibold">
                    <p>{day}</p>
                    <p className="font-normal">{date}</p>
                    <div className="flex gap-1 items-center">
                        <span className="text-sm"><FaClock/></span>{' '}
                        <span className="">{timeStart}</span>
                    </div>
                </div>
            </div>
            <div className={`px-2 pt-4 cursor-pointer`} onClick={goToJob}>
                
                <div className="flex gap-3">
                    <img className="w-24 h-24 rounded-lg" src={`${imageClient? urlFor(imageClient): 'nothing'}`} alt="Client Image"/>
                    <div className="md:w-44 w-full">
                        <h1 className="font-bold text-xl mb-2">{title}</h1>
                        <p className=" text-base">{address}</p>
                        <p className="text-gray-700 text-base">{postcode}</p>
                        <br />
                        <p className="text-gray-700 text-xs italic">{details}</p>
                        <div className="flex items-center text-right justify-end py-2">
                            <div className="text-sm">
                                <p className="text-gray-900 leading-none">{contactName}</p>
                                <p className="text-gray-600">{contactNumber}</p>
                            </div>
                        </div>
                    </div>
                </div>   
            </div>
            
            <div className="flex flex-col rounded-2xl bg-white border border-orange-400 overflow-auto max-h-40">
                <div className="flex justify-center rounded-t-2xl">
                    <p className="text-sm w-16 text-orange rounded-full font-semibold text-center">{guysAmount}x Guy{guysAmount >= 2 && 's'}</p>
                </div>
                
                {guys.length > 0 && guys.map(({ name, phone, profileImage}: any)=>
                (<div key={name}>
                    <div className="flex items-center  justify-between py-2 px-2">
                        <div className="flex  items-center">
                            <img className="w-10 h-10 rounded-lg mr-4" src={`${profileImage? urlFor(profileImage):'/noProfileImage.png'}`} alt="Avatar of Jonathan Reinink"/>
                            <div className="text-sm">
                                <p className="text-gray-900 leading-none">{name}</p>
                                <p className="text-gray-500 text-xs">{phone}</p>
                            </div>
                        </div>
                        <button className="bg-orange-500 text-white rounded-lg py-1 px-3 text-sm" onClick={() => sendMessage(phone)}>
                            Sent
                        </button>
                    </div>
                </div>))}
            </div>
        </div>
  
    )
}
