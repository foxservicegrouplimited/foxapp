export default function Footer(){
    return(
        <footer className=" bg-black text-white flex h-24 w-full items-center justify-center border-t border-gray-900">
        <div className="flex justify-between">
          <div>
            <a
            className="flex items-center justify-center gap-2"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            >
              Fox Service Group Limited
            </a>
            <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
          </div>
          <div>
            {/* Social media links here */}
          </div>
        </div>
      </footer>
    )
}