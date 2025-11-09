import { FaTwitter,FaInstagram,FaFacebook,FaTiktok } from "react-icons/fa";



function Footer() {
  return (
    <footer className="flex flex-wrap bg-[#1E0F1C] text-white px-10 py-10 gap-8 justify-between">
      {/* === Logo et Slogan === */}
      <div className="flex-1 min-w-[200px]">
        <h2 className="text-3xl font-bold text-yellow-400">Lemon Citron 🍋</h2>
        <p className="mt-3 text-sm text-gray-300">
          Saveurs fraîches, ambiance ensoleillée.<br />
          Venez goûter le vrai goût du citron !
        </p>
        <p className="mt-5 text-xs text-gray-400">© 2025 Lemon Citron. Tous droits réservés.</p>
      </div>

      {/* === Navigation rapide === */}
      <div className="flex-1 min-w-[200px]">
        <h3 className="text-lg font-semibold text-yellow-400 mb-3">Navigation</h3>
        <ul className="space-y-2 text-gray-300">
          <li><a href="#" className="hover:text-yellow-400 transition">Accueil</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition">Menu</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition">Réservations</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition">À propos</a></li>
          <li><a href="#" className="hover:text-yellow-400 transition">Contact</a></li>
        </ul>
      </div>

      {/* === Contact === */}
      <div className="flex-1 min-w-[200px]">
        <h3 className="text-lg font-semibold text-yellow-400 mb-3">Contact</h3>
        <ul className="space-y-2 text-gray-300">
          <li>📍 24 Rue du Soleil, Nice</li>
          <li>📞 +33 4 93 12 34 56</li>
          <li>✉️ contact@lemoncitron.fr</li>
          <li>🕓 Lun - Dim : 11h00 - 23h00</li>
        </ul>
      </div>

      {/* === Réseaux sociaux === */}
      <div className="flex-1 min-w-[200px]">
        <h3 className="text-lg font-semibold text-yellow-400 mb-3">Suivez-nous</h3>
        <div className="flex gap-4 text-2xl">
          <a href="#" className="hover:text-yellow-400 transition" aria-label="Facebook">
            <FaFacebook/>
          </a>
          <a href="#" className="hover:text-yellow-400 transition" aria-label="Instagram">
          <FaInstagram/>
          </a>
          <a href="#" className="hover:text-yellow-400 transition" aria-label="Twitter">
          <FaTwitter/>
          </a>
          <a href="#" className="hover:text-yellow-400 transition" aria-label="TikTok">
          <FaTiktok/>
            
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer