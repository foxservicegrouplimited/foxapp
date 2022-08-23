import Link from 'next/link'
import { useRouter } from 'next/router';
import { AiFillFolderOpen, AiOutlineFileSearch } from "react-icons/ai"
import { GiDrill } from "react-icons/gi"
import { MdOutlineDoneOutline } from "react-icons/md"


export default function Navbar(){

  const router = useRouter()
  const page = router.route

    return (
        <nav className='sm:bg-gray-200 bg-white sm:w-80 rounded-t-3xl sm:rounded-none sm:relative w-full fixed bottom-0 shadow-2xl'>
          <ul className='text-cyan-900 h-20 sm:h-60 sm:px-6 flex justify-evenly sm:flex-col sm:items-start sm:w-64 items-center sm:fixed'>
            <li>
              <Link href="/office/">
                <a className={`${page === '/office' && 'text-orange'} rounded px-4 flex flex-col items-center text-4xl`}>
                  <AiFillFolderOpen/>
                  <span className='text-xs'>open</span>
                </a>
              </Link>
            </li>
            <li>
              <Link href="/office/jobs/today">
                <a className={`${page === '/office/jobs/now' && 'text-orange'} rounded px-4 flex flex-col items-center text-4xl`}>
                  <GiDrill/>
                  <span className='text-xs'>today</span>
                </a>
              </Link>
            </li>
            <li>
              <Link href="/office/jobs/done">
                <a className={`${page === '/office/jobs/done' && 'text-orange'} rounded px-4 flex flex-col items-center text-4xl`}>
                  <MdOutlineDoneOutline/>
                  <span className='text-xs'>done</span>
                </a>
              </Link>
            </li>
            <li>
              <Link href="/office/jobs/done/old">
                <a className={`${page === '/office/jobs/done/old' && 'text-orange'} rounded px-4 flex flex-col items-center text-4xl`}>
                  <AiOutlineFileSearch/>
                  <span className='text-xs'>Old</span>
                </a>
              </Link>
            </li>
          </ul>
        </nav>
    )
}