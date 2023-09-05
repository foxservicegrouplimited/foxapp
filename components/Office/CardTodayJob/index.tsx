import { FaClock } from "react-icons/fa"

import Modal from 'react-modal';

import moment from 'moment';

import client from '../../../lib/client'

import imageUrlBuilder from '@sanity/image-url'
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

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
    imageClient: string[],
    guys:string[],

    contactName: string,
    contactNumber: string,
    dateStart: string,
    dateFinished: string,

  }

// Modal.setAppElement('#porra');

export default function CardTodayJob({title, dateFinished, address,postcode,details, contactName, contactNumber, guysAmount, dateStart, guys, imageClient, id}: CardProps){

    console.log('profissa',imageClient)

    const [newDataFinish, setnewDataFinish] = useState('2022-06-25T22:00:00.000Z')
    const [modalIsOpen, setIsOpen] = useState(false);
    const [hour, setHour] = useState('');
    const newDate = moment(dateStart).format('YYYY-MM-DD')


    const subtractHours = (date:any, hours:any) => {
        const result = new Date(date);
        result.setHours(result.getHours() - hours);
        return result;
      };
      const parateste = new Date(newDataFinish);
      
     try{
        console.log(subtractHours(parateste, 1).toISOString())
    
      }catch{
        console.log('error data')
      }      

    useEffect(()=>(
        setnewDataFinish(`${newDate}T${hour}:00.000Z`)
    ),[hour])


    const timeStart = moment(dateStart).format('LT')
    const date = moment(dateStart).format('DD/MM')
    const day =  moment(dateStart).format('dddd')

  
    
    const colorStatus = "bg-black"
 
    const router = useRouter()

    const finishJob =  async (e:any) => {

        
       let okidok = subtractHours(parateste, 1).toISOString()

       let data = {
        _type: 'job',
        _id: id,
        title, 
        address,
        postcode,
        details, 
        contactName, 
        contactNumber, 
        guysAmount, 
        dateStart, 
        guys, 
        imageClient,
        status: 'done',
        dateFinished: okidok,
        }

        let response

        try {
        response = await fetch('/api/updateJob', {
            method: 'POST',
            body: JSON.stringify(data)
        })
        
        } catch (err) {
        
        }
    }

    
    

    const goToJob = (e:any) => {
        e.preventDefault()
        window.open(`https://adminfox.sanity.studio/desk/job;${id}`, '_blank')
    }

    function closeModal() { setIsOpen(false) }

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
            <div className={`px-2 pt-4 `}>
                
                <div className="flex gap-3">
                    <img className="w-24 h-24 rounded-lg cursor-pointer" onClick={goToJob} src={`${imageClient? urlFor(imageClient): 'nothing'}`} alt="Client Image"/>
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
                            <img className="w-10 h-10 rounded-lg mr-4" src={`${urlFor(profileImage)}`} alt="Avatar of Jonathan Reinink"/>
                            <div className="text-sm">
                                <p className="text-gray-900 leading-none">{name}</p>
                                <p className="text-gray-500 text-xs">{phone}</p>
                            </div>
                        </div>
                    </div>
                </div>))}
            </div>

            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Example Modal"
            >
                <h1>Qual Horario acabou?{hour}</h1>
                
                <form>
                <input type="time" id="appt" name="appt" value={hour} onChange={e => setHour(e.target.value)} />
                </form>
                <button onClick={closeModal}>x close</button>
                <button onClick={finishJob}>Finalizar</button>
            </Modal>
        </div>
  
    )
}
