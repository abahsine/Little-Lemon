import heroImg from '../assets/heroImg.svg'
import { FaStar } from "react-icons/fa";


function Reviews() {
  return (
    <section className='bg-gradient-to-b from-[#1E0F1C] to-[#84427B] py-20 px-5'>
      <h2 className='montserrat font-semibold text-3xl text-white mb-6 text-center'>
        Reviews
      </h2>
      <div className='text-white flex sm:flex-row sm:justify-around items-center py-10 gap-5 flex-col'>
        <Review name={'johanna'} commentaire={"C'était un super bon plat"} img={heroImg}></Review>
        <Review name={'johanna'} commentaire={"C'était un super bon plat"} img={heroImg}></Review>
        <Review name={'johanna'} commentaire={"C'était un super bon plat"} img={heroImg}></Review>

       
      </div>
    </section>
  )
}

function Review ({name , img , commentaire}){
  return(
    <article className='bg-white text-black montserrat py-6 px-2 flex max-w-[400px] md:w-1/3 gap-3'>
      <img className='w-[100px] h-[100px] rounded-[60%] ' src={img} alt="" />
      <div className=' flex flex-col flex-2 font-medium justify-between'>
         <h3 className='font-semibold capitalize' >{name}</h3>
         <div className='flex gap-1'>
        <FaStar className='text-amber-300 text-xl '/>
         <FaStar className='text-amber-300 text-xl '/>
         <FaStar className='text-amber-300 text-xl '/>
         <FaStar className='text-amber-300 text-xl '/>
         <FaStar className='text-amber-300 text-xl '/>
         </div>
         <p className='italic'>{commentaire}</p>
      </div>
       
    </article>

  )
}

export default Reviews
