function Plat({ name, img, description }) {
  return (
    <div className='border flex flex-col md:w-[20rem] min-w-[300px] max-w-[350px] md:min-w-[200px] md:h-[37rem] text-black'>
      <img className='md:h-1/2 object-cover' src={img} alt={`${name} image`} />
      <div className='bg-white flex-1 p-5'>
        <h4 className='montserrat font-semibold text-3xl pb-5'>{name}</h4>
        <p className='montserrat font-medium text-sm pb-5'>{description}</p>
        <a className='font-semibold cursor-pointer hover:text-[#A7001E]'>
          Lire la suite
        </a>
      </div>
    </div>
  )
}

export default Plat
