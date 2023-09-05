import Link from 'next/link';
import { useRouter } from 'next/router';
import { AiFillFolderOpen, AiOutlineFileSearch } from "react-icons/ai";
import { MdOutlineDoneOutline } from "react-icons/md";

export default function Navbar() {
  const router = useRouter();
  const page = router.route;

  return (
    <nav className='sm:bg-gray-200 bg-white sm:w-80 rounded-t-3xl sm:rounded-none sm:relative w-full fixed bottom-0 shadow-2xl'>
      <ul className='text-cyan-900 h-20 sm:h-60 sm:px-6 flex justify-evenly sm:flex-col sm:items-start sm:w-64 items-center sm:fixed'>
        <li>
          <Link href="/office/">
            <p className={`${page === '/office' ? 'text-orange' : ''} rounded px-4 flex flex-col items-center text-4xl`}>
              <AiFillFolderOpen />
              <span className='text-xs'>open</span>
            </p>
          </Link>
        </li>
        <li>
          <Link href="/office/jobs/done">
            <p className={`${page === '/office/jobs/done' ? 'text-orange' : ''} rounded px-4 flex flex-col items-center text-4xl`}>
              <MdOutlineDoneOutline />
              <span className='text-xs'>done</span>
            </p>
          </Link>
        </li>
        <li>
          <Link href="/office/jobs/done/old">
            <p className={`${page === '/office/jobs/done/old' ? 'text-orange' : ''} rounded px-4 flex flex-col items-center text-4xl`}>
              <AiOutlineFileSearch />
              <span className='text-xs'>Old</span>
            </p>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
