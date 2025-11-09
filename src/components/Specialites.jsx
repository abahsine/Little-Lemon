import CallToAction from './CallToAction'
import Plat from './Plat'
import salad from '../assets/greek salad.jpg'
import restFood from '../assets/restauranfood.jpg'

import dessert from '../assets/lemon dessert.jpg'


function Specialites() {

  const Plats = [
    {
       name:'Salade Citron',
            img:salad,
            description:"Un bol de fraîcheur avec des tomates cerises, du concombre, de la feta émiettée, des olives noires et une touche de citron confit maison. Arrosée d’une vinaigrette légère au miel et à l’huile d’olive — un vrai rayon de soleil dans ton assiette."

    },
     {
       name:'rest food',
            img:restFood,
            description:"Un bol de fraîcheur avec des tomates cerises, du concombre, de la feta émiettée, des olives noires et une touche de citron confit maison. Arrosée d’une vinaigrette légère au miel et à l’huile d’olive — un vrai rayon de soleil dans ton assiette."

    },
     {
       name:'dessert',
            img:dessert,
            description:"Un bol de fraîcheur avec des tomates cerises, du concombre, de la feta émiettée, des olives noires et une touche de citron confit maison. Arrosée d’une vinaigrette légère au miel et à l’huile d’olive — un vrai rayon de soleil dans ton assiette."

    }
  ]

  
  return (
    <section className='flex flex-col py-15 bg-[#1E0F1C] px-15'>
      <div className='flex justify-center gap-[60%] pb-12'>
        <h2 className='montserrat font-semibold text-3xl'>Specialités</h2>
        {innerWidth > 850 && <CallToAction text='Menu' link='#' cla='px-8 py-2' />}
      </div>

      <div className='flex md:flex-row flex-col gap-5 md:justify-around items-center'>
        {Plats.map((element, i ) => (
          <Plat
            key={i}
            name= {element.name}
            img={element.img}
            description={element.description}/>
        ))}
      </div>
    </section>
  )
}

export default Specialites
