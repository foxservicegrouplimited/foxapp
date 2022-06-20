import Image from 'next/image'

export default function Header(){
    return (
        <header className="bg-gray-200 p-2 md:fixed w-full md:h-16 md:z-50">
            <div className='pl-6 flex gap-5'>
                <div className='w-12'>
                    <Image src="/favicon.png" alt="Vercel Logo" width={72} height={72} />
                </div>
                <h1 className="text-4xl font-bold">
                    <span className='text-orange'>Office</span>
                </h1>
            </div>   
        </header>
    )
}