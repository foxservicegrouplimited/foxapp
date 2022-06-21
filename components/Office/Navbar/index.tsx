import Link from 'next/link'
import { useRouter } from 'next/router';

export default function Navbar(){

  const router = useRouter()
  const page = router.route

    return (
        <nav className='bg-gray-200 sm:w-80 md:relative w-full fixed bottom-0'>
          <ul className='text-cyan-900 h-20 sm:h-60 sm:px-6 flex justify-evenly sm:flex-col sm:items-start sm:w-64 items-center sm:fixed'>
            <li>
              <Link href="/office/">
                <a className={`${page === '/office' && 'bg-orange text-white'} rounded px-4 py-2`}>Open</a>
              </Link>
            </li>
            <li>
              <Link href="#">
                <a className={`${page === '#' && 'bg-orange text-white'} rounded px-4 py-2`}>Proguess</a>
              </Link>
            </li>
            <li>
              <Link href="/office/jobs/done">
                <a className={`${page === '/office/jobs/done' && 'bg-orange text-white'} rounded px-4 py-2`}>Done</a>
              </Link>
            </li>
            <li className='sm:pt-20'>
              <Link href="https://adminfox.sanity.studio/desk/job">
                <a target="_blank" className='bg-blue-600 text-white rounded px-4 py-2'>New Job</a>
              </Link>
            </li>
          </ul>
        </nav>
    )
}