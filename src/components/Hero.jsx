import HeroImg from '../assets/Mario.jpg'

function Hero() {
  return (
    <section className='bg-[#955149] md:px-[6vw] flex md:flex-row flex-col-reverse py-[40px]'>
      <div className='flex flex-col py-10 md:w-1/2 gap-12 px-6'>
        <h1 className='montserrat font-bold text-[2.5rem]'>Little Lemon</h1>
        <p className='montserrat font-medium text-xl pb-10'>
          une expérience culinaire raffinée où saveurs locales et inspirations du monde se rencontrent dans une ambiance chaleureuse et contemporaine.
        </p>
        <a
          href='#'
          className='bg-[#E2E9C0] text-xl text-[#A7001E] py-4 px-3 rounded-sm montserrat font-semibold inline-block mr-auto'
        >
          Reserver Votre Table
        </a>
      </div>
      <div className='flex items-center justify-center md:w-1/2'>
        <img className='w-[90%] md:w-auto' src={HeroImg} alt='Hero' />
      </div>
    </section>
  )
}

export default Hero
