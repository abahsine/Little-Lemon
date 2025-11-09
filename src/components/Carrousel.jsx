function Carousel() {
  const slides = 6
  const [current,setCurrent] = useState(0)
  const previousSlide = ()=>{
    if(current==0) setCurrent(slides - 1 )
      else setCurrent(current -1)
  }

  useEffect(()=>{
    const Intervale = setInterval(()=>{

    previousSlide()
    },2000)

    return ()=>clearInterval(Intervale)}
  ,[])

 

  const nextSlide = ()=>{
    if(current==(slides-1)) setCurrent(0)
      else setCurrent(current+1)
   
  }

 return(
 <div className='w-[50%] border m-auto'>
 <div className='overflow-hidden relative scroll-auto'>
   <div className={`flex transition ease-in-out duration-500 `}
   style={{
    transform : `translateX(-${current *100}%)`
   }}
   >
  <img  src="https://www.mmv.fr/images/cms/paysage-montagne-ete/paysage-montagne-mont-blanc.jpg?frz-v=568" alt="" />
  <img  src="https://www.mmv.fr/images/cms/paysage-montagne-ete/paysage-montagne-mont-blanc.jpg?frz-v=568" alt="" />
  <img  src="https://www.mmv.fr/images/cms/paysage-montagne-ete/paysage-montagne-mont-blanc.jpg?frz-v=568" alt="" />
  <img  src="https://www.mmv.fr/images/cms/paysage-montagne-ete/paysage-montagne-mont-blanc.jpg?frz-v=568" alt="" />
  <img  src="https://www.mmv.fr/images/cms/paysage-montagne-ete/paysage-montagne-mont-blanc.jpg?frz-v=568" alt="" />
  <img  src="https://www.mmv.fr/images/cms/paysage-montagne-ete/paysage-montagne-mont-blanc.jpg?frz-v=568" alt="" />

  
  </div>
  <div className='absolute flex  top-[50%] w-full justify-between px-4'>
    <button onClick={previousSlide} className='text-1xl text-black font-black'>gauche </button>
    <button onClick={nextSlide} className='text-1xl text-black font-black'>droite </button>

  </div>
 </div>
 </div>
 )
}


export default Carousel