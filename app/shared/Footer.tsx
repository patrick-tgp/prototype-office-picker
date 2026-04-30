import Image from 'next/image'
import Link from 'next/link'
import MaxWidth from './MaxWidth'

const year = new Date().getFullYear()

const FOOTER_COLUMNS = [
  {
    title: 'Run',
    links: ['Run for office', 'Office picker', 'Candidate dashboard', 'Pricing'],
  },
  {
    title: 'Vote',
    links: ['Find your ballot', 'Voter registration', 'Election dates', 'Polling places'],
  },
  {
    title: 'About',
    links: ['Our mission', 'Team', 'Press', 'Contact'],
  },
]

const SOCIAL = ['X', 'IG', 'FB', 'YT']

const Footer = () => (
  <footer className="bg-primary-dark px-8 py-6 border-solid border-t border-zinc-200 pt-10">
    <MaxWidth>
      <div className="grid grid-cols-12">
        {FOOTER_COLUMNS.map((column) => (
          <div
            key={column.title}
            className="col-span-12 md:col-span-4 lg:col-span-3 text-start lg:text-left pt-10 md:pt-0"
          >
            <div className="text-slate-50 font-medium text-xl mb-5">
              {column.title}
            </div>
            {column.links.map((label) => (
              <div key={label} className="mb-3">
                <Link
                  href="#"
                  className="ml-3 text-slate-200 font-normal no-underline hover:underline"
                >
                  {label}
                </Link>
              </div>
            ))}
          </div>
        ))}
        <div className="col-span-12 lg:col-span-3 text-start pt-10 md:pt-0">
          <Image
            src="/images/logo/logo-white.svg"
            width={222}
            height={52}
            alt="GoodParty.org"
          />
          <div className="font-sfpro font-normal text-slate-200 text-[16px] leading-[24px] mt-4 max-w-lg">
            Not a political party. We&apos;re building free tools to change the
            rules, so good independent candidates can run and win!
            <br />
            <br />
            <Link href="#" className="text-slate-200">
              Join us!
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 mt-12">
        <div className="col-span-12 md:col-span-9">
          <div className="font-sfpro text-start lg:text-left text-slate-200">
            Copyright &copy; {year} GoodParty.org. All rights reserved. &nbsp;
            <Link
              href="#"
              className="font-normal text-slate-200"
            >
              Privacy Policy.
            </Link>{' '}
            &nbsp;
            <Link
              href="#"
              className="font-normal text-slate-200"
            >
              Terms of Service.
            </Link>
          </div>
        </div>
        <div className="flex col-span-12 md:col-span-3 justify-start order-first md:order-last mb-10">
          {SOCIAL.map((label) => (
            <div
              key={label}
              className="justify-start text-slate-50 text-[20px] pr-5"
            >
              <Link
                href="#"
                title={label}
                className="inline-block w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center text-sm no-underline hover:no-underline"
              >
                {label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </MaxWidth>
  </footer>
)

export default Footer
