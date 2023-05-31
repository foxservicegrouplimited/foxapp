import Image from 'next/image'
import Link from 'next/link'
import { IoMdAdd } from 'react-icons/io'

export default function Header(){
    return (
        <header className="bg-gray-200 md:fixed w-full md:h-16 md:z-50">
            <div className='flex justify-between items-center px-4 py-2'>
                <div className='flex gap-5'>
                    <div className='w-12'>
                        <Image src="/favicon.png" alt="Vercel Logo" width={72} height={72} />
                    </div>
                    <h1 className="text-4xl font-bold">
                        <span className='text-amber-700'>Office</span>
                    </h1>
                </div>
                <div>
                    <Link href="https://adminfox.sanity.studio/desk/job">
                        <a target="_blank" className='bg-blue-600 text-white text-2xl font-bold rounded py-2 px-4 flex items-center'>
                            <IoMdAdd/>
                            <span className='text-xs'>Job</span>
                        </a>
                    </Link>
                </div>
            </div>
        </header>
    )
}