import React from 'react';
import { ArtworkId } from '../types/store';

interface ProductArtworkProps {
  artwork: ArtworkId | 'custom-thali';
  className?: string;
}

const SharedDefs: React.FC = () => (
  <defs>
    <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#F8E28C" />
      <stop offset="35%" stopColor="#D4AF37" />
      <stop offset="70%" stopColor="#9A6B11" />
      <stop offset="100%" stopColor="#E6C35A" />
    </linearGradient>
    <linearGradient id="brassDark" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#E6C155" />
      <stop offset="50%" stopColor="#B8860B" />
      <stop offset="100%" stopColor="#6E4B07" />
    </linearGradient>
    <linearGradient id="panchalohaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#E8C670" />
      <stop offset="45%" stopColor="#B67E2B" />
      <stop offset="100%" stopColor="#5C3A10" />
    </linearGradient>
    <radialGradient id="lampHalo" cx="50%" cy="45%" r="52%">
      <stop offset="0%" stopColor="#F5A623" stopOpacity="0.48" />
      <stop offset="45%" stopColor="#D4AF37" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#1C120E" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="kumkumRed" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#A61C24" />
      <stop offset="100%" stopColor="#5A1218" />
    </linearGradient>
    <linearGradient id="turmericGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#F4B41A" />
      <stop offset="100%" stopColor="#C9730A" />
    </linearGradient>
    <linearGradient id="silkMaroon" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#7C1922" />
      <stop offset="55%" stopColor="#5A1218" />
      <stop offset="100%" stopColor="#3B0B10" />
    </linearGradient>
  </defs>
);

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  artwork,
  className = 'w-full h-full',
}) => {
  return (
    <svg viewBox="0 0 240 220" fill="none" className={className} aria-hidden="true">
      <SharedDefs />
      {/* Warm Radial Aura */}
      <circle cx="120" cy="108" r="95" fill="url(#lampHalo)" />
      {/* Pedestal reflection */}
      <ellipse cx="120" cy="184" rx="68" ry="11" fill="#0D0705" fillOpacity="0.35" />

      {artwork === 'rama-parivar-idol' && (
        <g>
          {/* Prabhavali Arch */}
          <path
            d="M52 172V104C52 56 82 28 120 22C158 28 188 56 188 104V172"
            stroke="url(#brassGrad)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M62 172V106C62 64 88 38 120 33C152 38 178 64 178 106V172"
            stroke="#F5D77A"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Kirtimukha Crown */}
          <circle cx="120" cy="24" r="7" fill="url(#brassGrad)" />
          {/* Lotus Pedestal */}
          <rect x="46" y="168" width="148" height="14" rx="4" fill="url(#brassDark)" />
          <rect x="54" y="160" width="132" height="9" rx="3" fill="url(#brassGrad)" />
          {/* Sri Rama (Center) */}
          <path d="M120 56L113 70H127L120 56Z" fill="url(#brassGrad)" />
          <circle cx="120" cy="78" r="9" fill="url(#panchalohaGrad)" />
          <path d="M107 158L111 94H129L133 158H107Z" fill="url(#panchalohaGrad)" />
          {/* Kodanda Bow */}
          <path d="M97 64C88 92 88 124 97 152" stroke="#F8E28C" strokeWidth="2.8" strokeLinecap="round" />
          {/* Sita Devi (Left) */}
          <circle cx="91" cy="92" r="7" fill="url(#panchalohaGrad)" />
          <path d="M81 158L85 103H97L101 158H81Z" fill="url(#brassGrad)" />
          {/* Lakshmana (Right) */}
          <circle cx="149" cy="90" r="7" fill="url(#panchalohaGrad)" />
          <path d="M139 158L143 101H155L159 158H139Z" fill="url(#brassGrad)" />
          {/* Hanuman kneeling */}
          <circle cx="120" cy="140" r="5.5" fill="url(#brassGrad)" />
          <path d="M111 160C111 150 129 150 129 160Z" fill="url(#panchalohaGrad)" />
        </g>
      )}

      {artwork === 'kuthuvilakku-lamp' && (
        <g>
          {/* Base */}
          <ellipse cx="120" cy="176" rx="42" ry="9" fill="url(#brassDark)" />
          <path d="M90 174C94 162 104 156 120 156C136 156 146 162 150 174Z" fill="url(#brassGrad)" />
          {/* Pillar */}
          <path d="M113 156L116 86H124L127 156Z" fill="url(#brassGrad)" />
          <ellipse cx="120" cy="134" rx="12" ry="4.5" fill="url(#brassDark)" />
          <ellipse cx="120" cy="112" rx="10" ry="4" fill="url(#brassDark)" />
          {/* Oil Bowl */}
          <path d="M78 76C84 92 100 96 120 96C140 96 156 92 162 76H78Z" fill="url(#brassGrad)" />
          <ellipse cx="120" cy="76" rx="42" ry="7" fill="#9A6B11" />
          {/* Kalash Top Finial */}
          <path d="M120 34L113 54H127L120 34Z" fill="url(#brassGrad)" />
          <circle cx="120" cy="60" r="9" fill="url(#brassDark)" />
          {/* 5 Glowing Flames */}
          <g className="animate-diya-flicker">
            <path d="M84 56C80 65 80 71 84 74C88 71 88 65 84 56Z" fill="#E07A16" />
            <path d="M84 62C82.5 66 82.5 69 84 71C85.5 69 85.5 66 84 62Z" fill="#FFF7DC" />
            <path d="M156 56C152 65 152 71 156 74C160 71 160 65 156 56Z" fill="#E07A16" />
            <path d="M156 62C154.5 66 154.5 69 156 71C157.5 69 157.5 66 156 62Z" fill="#FFF7DC" />
            <path d="M102 60C99 67 99 72 102 74C105 72 105 67 102 60Z" fill="#E07A16" />
            <path d="M138 60C135 67 135 72 138 74C141 72 141 67 138 60Z" fill="#E07A16" />
          </g>
        </g>
      )}

      {artwork === 'panchapatra-set' && (
        <g>
          {/* Brass Plate underneath */}
          <ellipse cx="120" cy="172" rx="74" ry="14" fill="url(#brassDark)" />
          <ellipse cx="120" cy="168" rx="68" ry="11" fill="url(#brassGrad)" />
          {/* Panchapatra Vessel */}
          <path d="M86 86L94 162C96 168 144 168 146 162L154 86H86Z" fill="url(#brassGrad)" />
          <ellipse cx="120" cy="86" rx="34" ry="8" fill="#6E4B07" stroke="#F8E28C" strokeWidth="2" />
          {/* Decorative embossed band */}
          <path d="M89 112C102 117 138 117 151 112" stroke="#7A4F08" strokeWidth="2" />
          {/* Udharani (Sacred Spoon) */}
          <path
            d="M158 58L130 144"
            stroke="url(#brassGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <ellipse cx="128" cy="147" rx="9" ry="5" transform="rotate(-18 128 147)" fill="#F8E28C" />
          <circle cx="160" cy="54" r="5" fill="#F8E28C" />
        </g>
      )}

      {artwork === 'nandi-brass-bell' && (
        <g>
          {/* Nandi Finial */}
          <ellipse cx="120" cy="48" rx="14" ry="9" fill="url(#brassGrad)" />
          <circle cx="109" cy="40" r="6" fill="url(#brassGrad)" />
          <path d="M105 35L102 28M111 35L114 28" stroke="#F8E28C" strokeWidth="2" strokeLinecap="round" />
          {/* Bell Handle */}
          <path d="M113 56H127L124 88H116L113 56Z" fill="url(#brassDark)" />
          <ellipse cx="120" cy="72" rx="10" ry="4" fill="url(#brassGrad)" />
          {/* Bell Dome */}
          <path
            d="M90 112C90 93 103 84 120 84C137 84 150 93 150 112C150 138 164 156 174 166H66C76 156 90 138 90 112Z"
            fill="url(#brassGrad)"
          />
          <ellipse cx="120" cy="166" rx="54" ry="9" fill="url(#brassDark)" />
          <circle cx="120" cy="171" r="7" fill="#F8E28C" />
          {/* Bell rings */}
          <path d="M84 134C102 140 138 140 156 134" stroke="#7A4F08" strokeWidth="2" />
        </g>
      )}

      {artwork === 'lotus-urli' && (
        <g>
          {/* Hammered Brass Bowl */}
          <path
            d="M52 114C52 152 80 172 120 172C160 172 188 152 188 114H52Z"
            fill="url(#brassGrad)"
          />
          <ellipse cx="120" cy="114" rx="68" ry="14" fill="#3C6E71" stroke="#F8E28C" strokeWidth="3.5" />
          <ellipse cx="120" cy="114" rx="60" ry="10" fill="#2A4E52" />
          {/* Floating Lotus & Diyas */}
          <path d="M120 96C114 106 114 114 120 118C126 114 126 106 120 96Z" fill="#F4A3B4" />
          <path d="M108 104C112 112 116 116 120 118C115 117 110 113 108 104Z" fill="#E87A90" />
          <path d="M132 104C128 112 124 116 120 118C125 117 130 113 132 104Z" fill="#E87A90" />
          {/* Floating marigold */}
          <circle cx="88" cy="112" r="8" fill="#E07A16" />
          <circle cx="152" cy="112" r="8" fill="#F4B41A" />
          {/* Floating tea lights */}
          <g className="animate-diya-flicker">
            <path d="M102 101C100 105 100 108 102 109C104 108 104 105 102 101Z" fill="#FFF3B0" />
            <path d="M138 101C136 105 136 108 138 109C140 108 140 105 138 101Z" fill="#FFF3B0" />
          </g>
        </g>
      )}

      {artwork === 'ganesha-idol' && (
        <g>
          {/* Pedestal */}
          <rect x="64" y="162" width="112" height="16" rx="5" fill="url(#brassDark)" />
          <path d="M72 162C78 150 162 150 168 162Z" fill="url(#brassGrad)" />
          {/* Crown */}
          <path d="M120 42L108 66H132L120 42Z" fill="url(#brassGrad)" />
          {/* Head & Ears */}
          <ellipse cx="92" cy="84" rx="14" ry="18" fill="url(#panchalohaGrad)" />
          <ellipse cx="148" cy="84" rx="14" ry="18" fill="url(#panchalohaGrad)" />
          <circle cx="120" cy="82" r="20" fill="url(#brassGrad)" />
          {/* Curved Trunk */}
          <path
            d="M120 84C120 102 106 108 103 100"
            stroke="#9A6B11"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Body */}
          <ellipse cx="120" cy="128" rx="30" ry="28" fill="url(#brassGrad)" />
          {/* Sacred Tilak */}
          <path d="M120 68V75" stroke="#A61C24" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {artwork === 'lakshmi-idol' && (
        <g>
          {/* Lotus Seat */}
          <ellipse cx="120" cy="164" rx="52" ry="12" fill="url(#brassDark)" />
          <path d="M74 162C84 148 156 148 166 162Z" fill="url(#brassGrad)" />
          {/* Prabhavali */}
          <circle cx="120" cy="96" r="54" stroke="url(#brassGrad)" strokeWidth="2.5" strokeDasharray="4 3" />
          {/* Crown */}
          <path d="M120 42L110 66H130L120 42Z" fill="url(#brassGrad)" />
          {/* Face & Torso */}
          <circle cx="120" cy="78" r="13" fill="url(#panchalohaGrad)" />
          <path d="M98 152L106 96H134L142 152H98Z" fill="url(#brassGrad)" />
          {/* Upper arms holding lotus */}
          <path d="M106 106L84 90M134 106L156 90" stroke="url(#panchalohaGrad)" strokeWidth="6" strokeLinecap="round" />
          <circle cx="82" cy="86" r="7" fill="#F4A3B4" />
          <circle cx="158" cy="86" r="7" fill="#F4A3B4" />
        </g>
      )}

      {artwork === 'bhimseni-camphor' && (
        <g>
          {/* Glass/Brass Jar */}
          <rect x="74" y="74" width="92" height="98" rx="14" fill="#FDFBF7" fillOpacity="0.16" stroke="url(#brassGrad)" strokeWidth="2.5" />
          {/* Brass Lid */}
          <rect x="78" y="56" width="84" height="20" rx="6" fill="url(#brassGrad)" />
          <ellipse cx="120" cy="54" rx="14" ry="5" fill="url(#brassDark)" />
          {/* Crystalline Camphor Chunks */}
          <polygon points="88,158 102,130 120,148 108,164" fill="#FDFBF7" fillOpacity="0.92" />
          <polygon points="114,158 128,126 148,144 134,164" fill="#F5EFE4" fillOpacity="0.95" />
          <polygon points="96,136 112,110 132,126 116,144" fill="#FFFFFF" fillOpacity="0.9" />
          <polygon points="128,134 146,114 156,138 140,148" fill="#F7F1E5" fillOpacity="0.88" />
          {/* Gold Label */}
          <rect x="86" y="96" width="68" height="24" rx="3" fill="#5A1218" stroke="#D4AF37" strokeWidth="1.2" />
          <text x="120" y="111" textAnchor="middle" fill="#F8E28C" fontSize="8" fontFamily="Cinzel" letterSpacing="1">
            BHIMSENI
          </text>
        </g>
      )}

      {artwork === 'sambrani-cups' && (
        <g>
          {/* Brass plate */}
          <ellipse cx="120" cy="166" rx="68" ry="12" fill="url(#brassGrad)" />
          {/* 3 Sambrani Charcoal/Resin Cups */}
          <path d="M74 134L80 162H106L112 134H74Z" fill="#4B3224" stroke="#8C5A3C" strokeWidth="1.5" />
          <path d="M128 134L134 162H160L166 134H128Z" fill="#4B3224" stroke="#8C5A3C" strokeWidth="1.5" />
          <path d="M100 122L106 154H134L140 122H100Z" fill="#362218" stroke="#D4AF37" strokeWidth="1.5" />
          {/* Glowing Guggal Resin inside center cup */}
          <ellipse cx="120" cy="122" rx="18" ry="5" fill="#E07A16" />
          <ellipse cx="120" cy="121" rx="10" ry="3" fill="#FFF0A8" />
          {/* Rising fragrant smoke wisps */}
          <g className="animate-incense" stroke="#F5E6C8" strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
            <path d="M114 112C106 96 126 84 116 66C109 54 122 42 118 32" />
            <path d="M126 110C134 94 116 80 126 62" />
          </g>
        </g>
      )}

      {artwork === 'dasangam-dhoop' && (
        <g>
          {/* Rosewood Holder */}
          <rect x="66" y="156" width="108" height="16" rx="6" fill="#3D2216" stroke="url(#brassGrad)" strokeWidth="1.5" />
          {/* Dhoop Cones */}
          <path d="M84 156L94 114L104 156Z" fill="#6B3E26" />
          <path d="M110 156L120 106L130 156Z" fill="#522D1A" />
          <path d="M136 156L146 116L156 156Z" fill="#6B3E26" />
          {/* Agarbatti Sticks */}
          <line x1="120" y1="156" x2="148" y2="66" stroke="#C88A4B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="116" y1="156" x2="94" y2="72" stroke="#B0723A" strokeWidth="2.5" strokeLinecap="round" />
          {/* Glowing tips */}
          <circle cx="148" cy="66" r="3" fill="#FF6B1A" />
          <circle cx="94" cy="72" r="3" fill="#FF6B1A" />
          <g className="animate-incense" stroke="#F8E28C" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
            <path d="M148 60C142 46 156 38 148 24" />
            <path d="M94 66C88 52 100 42 94 28" />
          </g>
        </g>
      )}

      {artwork === 'pasupu-kumkum-set' && (
        <g>
          {/* Brass Tray */}
          <ellipse cx="120" cy="166" rx="74" ry="13" fill="url(#brassGrad)" />
          {/* Left Bowl - Pasupu (Turmeric) */}
          <path d="M68 128C68 152 84 162 98 162C112 162 120 152 120 128H68Z" fill="url(#brassDark)" />
          <path d="M72 128C82 108 106 108 116 128Z" fill="url(#turmericGold)" />
          {/* Right Bowl - Kumkum */}
          <path d="M120 128C120 152 128 162 142 162C156 162 172 152 172 128H120Z" fill="url(#brassDark)" />
          <path d="M124 128C134 108 158 108 168 128Z" fill="url(#kumkumRed)" />
          {/* Vibhuti Bowl top center */}
          <path d="M98 96C98 112 108 120 120 120C132 120 142 112 142 96H98Z" fill="url(#brassGrad)" />
          <path d="M102 96C110 82 130 82 138 96Z" fill="#EFEAE2" />
        </g>
      )}

      {artwork === 'cow-ghee-jar' && (
        <g>
          {/* Brass / Glass Matka Jar */}
          <path
            d="M84 82H156L150 96C164 108 168 134 158 154C150 168 136 174 120 174C104 174 90 168 82 154C72 134 76 108 90 96L84 82Z"
            fill="#F4B41A"
            fillOpacity="0.88"
            stroke="url(#brassGrad)"
            strokeWidth="3"
          />
          {/* Brass Lid */}
          <rect x="86" y="64" width="68" height="16" rx="5" fill="url(#brassGrad)" />
          <circle cx="120" cy="58" r="6" fill="url(#brassDark)" />
          {/* Label */}
          <rect x="92" y="114" width="56" height="28" rx="4" fill="#5A1218" stroke="#D4AF37" strokeWidth="1.2" />
          <text x="120" y="128" textAnchor="middle" fill="#F8E28C" fontSize="8" fontFamily="Cinzel">
            A2 COW
          </text>
          <text x="120" y="138" textAnchor="middle" fill="#FDFBF7" fontSize="7" fontFamily="Cinzel">
            POOJA GHEE
          </text>
        </g>
      )}

      {artwork === 'sesame-oil-bottle' && (
        <g>
          {/* Traditional Brass / Amber Flask */}
          <path
            d="M106 52H134V74L154 102C160 112 160 152 150 164C142 172 98 172 90 164C80 152 80 112 86 102L106 74V52Z"
            fill="#C9730A"
            fillOpacity="0.85"
            stroke="url(#brassGrad)"
            strokeWidth="3"
          />
          <rect x="103" y="42" width="34" height="12" rx="3" fill="url(#brassGrad)" />
          <rect x="94" y="112" width="52" height="34" rx="4" fill="#1C120E" stroke="#D4AF37" strokeWidth="1.2" />
          <text x="120" y="128" textAnchor="middle" fill="#D4AF37" fontSize="8" fontFamily="Cinzel">
            NUWULA
          </text>
          <text x="120" y="139" textAnchor="middle" fill="#FDFBF7" fontSize="7" fontFamily="Cinzel">
            TIL OIL
          </text>
        </g>
      )}

      {artwork === 'satyanarayana-kit' && (
        <g>
          {/* Luxury Maroon & Gold Pooja Chest */}
          <rect x="52" y="88" width="136" height="84" rx="8" fill="url(#silkMaroon)" stroke="url(#brassGrad)" strokeWidth="3" />
          <path d="M52 108H188" stroke="#D4AF37" strokeWidth="2" />
          <rect x="108" y="102" width="24" height="14" rx="3" fill="url(#brassGrad)" />
          {/* Kalash & Diya peeking from top */}
          <circle cx="92" cy="70" r="12" fill="url(#brassGrad)" />
          <path d="M84 58C76 50 76 42 84 48M100 58C108 50 108 42 100 48" stroke="#3D8A4E" strokeWidth="3" strokeLinecap="round" />
          {/* Sacred Vratam Book */}
          <rect x="116" y="54" width="44" height="34" rx="3" fill="#E07A16" stroke="#F8E28C" strokeWidth="1.5" />
          <text x="138" y="75" textAnchor="middle" fill="#FDFBF7" fontSize="7.5" fontFamily="Cinzel">
            VRATAM
          </text>
        </g>
      )}

      {artwork === 'varalakshmi-kit' && (
        <g>
          {/* Kalash Pot */}
          <path
            d="M96 96H144L138 112C152 122 156 144 146 160C138 172 102 172 94 160C84 144 88 122 102 112L96 96Z"
            fill="url(#brassGrad)"
          />
          {/* Ammavaru Face Relief on Coconut */}
          <circle cx="120" cy="74" r="18" fill="#8C5828" stroke="#D4AF37" strokeWidth="2" />
          <circle cx="120" cy="74" r="13" fill="url(#brassGrad)" />
          {/* Eyes & Bindi */}
          <circle cx="120" cy="69" r="2.2" fill="#A61C24" />
          <path d="M113 74H117M123 74H127" stroke="#2A1812" strokeWidth="1.5" strokeLinecap="round" />
          {/* Mango leaves & Silk drape */}
          <path d="M98 92C84 82 78 72 78 72C88 72 96 80 102 90" stroke="#3D8A4E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M142 92C156 82 162 72 162 72C152 72 144 80 138 90" stroke="#3D8A4E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M90 132C110 142 130 142 150 132" stroke="#A61C24" strokeWidth="8" />
        </g>
      )}

      {artwork === 'silk-vastra-rudraksha' && (
        <g>
          {/* Folded Silk Altar Cloth */}
          <rect x="58" y="96" width="124" height="72" rx="8" fill="url(#silkMaroon)" stroke="#D4AF37" strokeWidth="2.5" />
          <rect x="66" y="104" width="108" height="56" rx="4" stroke="#F8E28C" strokeWidth="1.2" strokeDasharray="5 3" />
          {/* Gold Zari Border */}
          <rect x="58" y="146" width="124" height="14" fill="url(#brassGrad)" />
          {/* Rudraksha Mala Draped */}
          {[
            [92, 88],
            [102, 76],
            [114, 70],
            [126, 70],
            [138, 76],
            [148, 88],
            [144, 102],
            [132, 112],
            [120, 116],
            [108, 112],
            [96, 102],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="6"
              fill="#6E3B1E"
              stroke="#D4AF37"
              strokeWidth="1.2"
            />
          ))}
          <circle cx="120" cy="126" r="7" fill="url(#brassGrad)" />
        </g>
      )}

      {artwork === 'custom-thali' && (
        <g>
          <ellipse cx="120" cy="120" rx="76" ry="62" fill="url(#brassDark)" />
          <ellipse cx="120" cy="116" rx="70" ry="56" fill="url(#brassGrad)" stroke="#F8E28C" strokeWidth="2" />
          <ellipse cx="120" cy="116" rx="52" ry="40" stroke="#7A4F08" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Diya, Kumkum, Haldi, Bell */}
          <circle cx="96" cy="100" r="11" fill="url(#kumkumRed)" stroke="#F8E28C" strokeWidth="1.5" />
          <circle cx="144" cy="100" r="11" fill="url(#turmericGold)" stroke="#F8E28C" strokeWidth="1.5" />
          <ellipse cx="120" cy="136" rx="14" ry="8" fill="url(#brassDark)" stroke="#F8E28C" strokeWidth="1.5" />
          <path d="M120 118C117 125 117 130 120 132C123 130 123 125 120 118Z" fill="#E07A16" />
        </g>
      )}
    </svg>
  );
};
