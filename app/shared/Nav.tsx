import Image from 'next/image'
import Link from 'next/link'

const Nav = () => (
  <>
    <div id="top-nav" className="fixed w-screen h-14 z-50">
      <div className="relative bg-indigo-50 lg:block border-solid border-b border-zinc-200 px-5 lg:px-8 z-50 h-14">
        <div
          className="flex justify-between items-center h-14"
          data-testid="navbar"
        >
          <div className="flex items-center">
            <Link
              href="#"
              className="flex items-center no-underline"
              id="nav-logo"
            >
              <Image
                src="/images/logo/heart.svg"
                width={30}
                height={24}
                alt="GoodParty.org"
                priority
              />
            </Link>
            <nav className="hidden lg:flex items-center ml-8 gap-6 text-sm text-indigo-900 font-medium">
              <Link href="#" className="no-underline hover:underline">
                Run for office
              </Link>
              <Link href="#" className="no-underline hover:underline">
                Vote
              </Link>
              <Link href="#" className="no-underline hover:underline">
                About
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="#"
              className="hidden md:inline-block text-sm text-indigo-900 font-medium no-underline hover:underline"
            >
              Sign in
            </Link>
            <Link
              href="#"
              className="inline-flex items-center bg-secondary text-secondary-contrast text-sm font-semibold rounded-full px-4 py-2 no-underline hover:no-underline"
            >
              Get started
            </Link>
          </div>
        </div>
      </div>
    </div>
    <div id="top-nav-spacer" className="h-14 relative">
      &nbsp;
    </div>
  </>
)

export default Nav
