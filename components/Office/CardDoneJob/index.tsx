import { FaClock } from "react-icons/fa"
import moment from 'moment';
import client from '../../../lib/client'
import imageUrlBuilder from '@sanity/image-url'
import { useRouter } from "next/router";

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
  }

export default function CardDoneJob({title,address,postcode, guysAmount, dateStart,dateFinished, guys, imageClient, id}: CardProps){

    const timeStart = moment(dateStart).format('HH:mm')
    const timeFinished = moment(dateFinished).format('HH:mm')

    const router = useRouter()
    const goToJob = (e:any) => {
        e.preventDefault()
        router.push(`https://adminfox.sanity.studio/desk/job;${id}`)
    }

    return (
        <div className="w-full h-full rounded overflow-hidden shadow-xl text-gray-700">
            <div className={`cursor-pointer`} onClick={goToJob}>
                
                    <div className="flex justify-between">
                        <img className="w-32" src={`${imageClient? urlFor(imageClient): 'nothing'}`} alt="Sunset in the mountains"/>

                         <div className="flex flex-col justify-around w-full px-3">
                            <div className="flex">                                
                                <div className="w-full">
                                    <h1 className="font-bold text-xl">{title}</h1>
                                    <p className=" text-sm">{address}</p>
                                </div>
                                
                            </div>  
                            <div className="flex flex-row justify-end ">
                                <div className="flex sm:w-48 w-full overflow-auto justify-end items-center">
                                    <div className="bg-orange-200 flex w-8 h-6 mx-2 rounded-3xl items-center content-center justify-center">
                                        <span className="self-center text-orange-500 text-sm font-bold">{guysAmount}</span>
                                    </div>
                                {guys.length > 0 && guys.map(({ name, profileImage}: any)=>
                                (
                                    <img key={name} className="w-10 h-10 rounded-full border border-orange-500" 
                                    src={`${profileImage? urlFor(profileImage):'/noProfileImage.png'}`} 
                                    alt="Guys image"/>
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
                                    <div className="">
                                        <p className="font-light text-xs">Total</p>
                                        <p className="text-sm font-semibold">8h</p>
                                    </div>
                                </div> 
                    </div>
    
                 
            </div>
        </div>
  
    )
}