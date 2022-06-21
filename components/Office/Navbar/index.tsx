import Link from 'next/link'

export default function Navbar(){
    return (
        <nav className='bg-gray-200 md:w-80 md:relative w-full fixed bottom-0'>
          <ul className='text-cyan-900 h-20 flex justify-evenly md:flex-col content-center p-8 md:fixed'>
            <li>
              <Link href="/office/">
                <a>Open</a>
              </Link>
            </li>
            <li>
              <Link href="/office/jobs/progress">
                <a>Proguess</a>
              </Link>
            </li>
            <li>
              <Link href="/office/jobs/done">
                <a>Done</a>
              </Link>
            </li>
          </ul>
        </nav>
    )
}