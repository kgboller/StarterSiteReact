import Link from 'next/link'
import { useState } from 'react'

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <nav className='bg-gray-800 text-white sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 py-4 flex justify-between items-center'>
        <Link href='/'><span className='text-xl font-bold cursor-pointer'>StarterSite</span></Link>
        <div className='hidden md:flex space-x-6'>
          <Link href='#'>Home</Link>
          <Link href='#'>About</Link>
          <Link href='#'>Contact</Link>
        </div>
        <div className='md:hidden'>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className='md:hidden bg-gray-800 px-4 py-2 space-y-1'>
          <Link href='#'>Home</Link>
          <Link href='#'>About</Link>
          <Link href='#'>Contact</Link>
        </div>
      )}
    </nav>
  )
}
