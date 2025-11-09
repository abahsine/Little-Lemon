import AboutImg from '../assets/restaurant chef B.jpg'


function About (){
 return(
     <section className='bg-gradient-to-b from-[#84427B] to-[#A7001E] md:px-[6vw] flex md:flex-row flex-col-reverse py-[40px]'>
        <div className='flex flex-col py-10 md:w-1/2 gap-12 px-6  justify-center'>
          <h1 className='montserrat font-bold md:text-[2.5rem] md:whitespace-nowrap text-[1.5rem]'>A propos de nous</h1>
          <p className='montserrat font-medium text-xl pb-10'>
            une expérience culinaire raffinée où saveurs locales et inspirations du monde se rencontrent dans une ambiance chaleureuse et contemporaine.
          </p>
     
        </div>
        <div className='flex items-center justify-center md:w-1/2'>
          <img className='w-[90%] max-w-[500px] md:w-auto' src={AboutImg} alt='Hero' />
        </div>
      </section>
 )
}

export default About