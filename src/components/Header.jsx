import { useState } from 'react'
import Hamburger from 'hamburger-react'
import CallToAction from './CallToAction'
import Logo from '../assets/Logo.svg'
import { Link } from 'react-router-dom'

function Header() {
  const [isOpen, setOpen] = useState(true)
  const screnMedia = window.innerWidth < 550
  const menuStyle = isOpen
    ? 'flex flex-col md:flex-row md:gap-3 font-regular mr-5 gap-2 md:mr-0 p-4 text-lg md:text-xl'
    : 'hidden'

  return (
    <header className='flex justify-between items-start bg-[#1E0F1C] py-4 px-2 md:px-10'>
      <img src={Logo} className='text-2xl whitespace-nowrap font-semibold montserrat md:my-auto'>
        
      </img>
      <nav>
        <div className='flex items-center justify-end'>
          {screnMedia && <Hamburger toggled={isOpen} toggle={setOpen} />}
        </div>
        <ul className={menuStyle}>
          <li className='transition duration-800 ease-in-out hover:text-amber-200 hover:border-b hover:text-[22px]'>
            <Link to={'/'} >Accueil</Link>
          </li>
          <li className='transition duration-800 ease-in-out hover:text-amber-200 hover:border-b hover:text-[22px] whitespace-nowrap'>
            <Link to={'/A propos'}>A propos</Link>
          </li>
          <li className='transition duration-800 ease-in-out hover:text-amber-200 hover:border-b hover:text-[22px]'>
            <Link to={'/specialitées'}>Menu</Link>
          </li>
          <li className='transition duration-800 ease-in-out hover:text-amber-200 hover:border-b hover:text-[22px]'>
            <Link to={'/'}>Commander</Link>
          </li>
          <li className='transition duration-800 ease-in-out hover:text-amber-200 hover:border-b hover:text-[22px] mb-3 md:mb-0'>
            <Link to={'/'}>Connexion</Link>
          </li>
          <li>
            <CallToAction text='Reserver' link='https://google.com' />
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
