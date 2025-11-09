import { Link } from "react-router-dom"

function CallToAction({ text, link, cla }) {
  return (
    <Link to={'/Reserver'}
      href={link}
      className={
        'bg-[#E2E9C0] text-xl text-[#A7001E] py-1 px-3 rounded-sm montserrat font-semibold ' +
        (cla || '')
      }
    >
      {text}
    </Link>
  )
}

export default CallToAction
