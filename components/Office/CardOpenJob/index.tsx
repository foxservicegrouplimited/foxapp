import { FaClock } from "react-icons/fa"

import moment from 'moment';

import client from '../../../client'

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
    guysName: string[],
    guysPhone: string[],
    imageClient: string[],

    contactName: string,
    contactNumber: string,
    dateStart: string,

  }

export default function CardOpenJob({title,address,postcode,details, contactName, contactNumber, guysAmount, dateStart,guysName, guysPhone, imageClient, id}: CardProps){

    const timeStart = moment(dateStart).format('LT')
    const date = moment(dateStart).format('DD/MM')
    const day =  moment(dateStart).format('dddd')

    const zip = (a1: any, a2: any) => a1.map((x:any, i:any) => [x, a2[i]]);

    const arr1 = guysName;
    const arr2 = guysPhone;

    const guys = zip(arr1, arr2)

    const colorStatus = "bg-emerald-500"

    const router = useRouter()

    const goToJob = (e:any) => {
        e.preventDefault()
        router.push(`https://adminfox.sanity.studio/desk/job;${id}`)
    }

    return (
        <div className=" sm:w-80 w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-orange-100 text-gray-700">
            <div className={colorStatus}>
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
                    <img className="w-24 h-24 rounded-lg" src={`${urlFor(imageClient)}`} alt="Sunset in the mountains"/>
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
                
                {guys.map((name='') => 
                <div key={name}>
                    <div className="flex items-center  justify-between py-2 px-2">
                    <div className="flex  items-center">
                        <img className="w-10 h-10 rounded-lg mr-4" src="https://tailwindcss.com/img/jonathan.jpg" alt="Avatar of Jonathan Reinink"/>
                        <div className="text-sm">
                            <p className="text-gray-900 leading-none">{name[0]}</p>
                            <p className="text-gray-500 text-xs">{name[1]}</p>
                        </div>
                    </div>
                    <button className="bg-gray-200 text-white rounded-lg py-1 px-3 text-sm">
                        Sent
                    </button>
                
            </div>
      </div>)}
            </div>
        </div>
  
    )
}