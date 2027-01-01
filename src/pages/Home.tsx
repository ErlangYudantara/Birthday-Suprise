import { Link } from 'react-router-dom'
import SlidePhoto from '../components/SlidePhoto'
import Character from '../components/CharacterDecoration'
import { personal } from '../data/personal'
import { images } from '../data/images'
import NetBackground from '../components/NetBackground'
import Highlight from '../components/Highlight'

// foto yang bergantian di Home
const herPhotos = [personal.photo, ...images.memories.slice(0, 6)] // foto dia
const ourPhotos = [personal.smallPhoto, ...images.memories.slice(6)] // foto berdua

export default function Home() {
  return (
    <>
      <NetBackground>
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
          <section>
            <p className="hidden md:block font-serif italic text-lg mb-3">A Little Birthday Surprise</p>
            <h1 className="!text-[2.75rem] !mb-3 md:!mb-6 md:!text-[clamp(2.75rem,min(5.5vw,9.5vh),5.5rem)]">
              Happy <Highlight>Birthday</Highlight>, My Favorite Person.
            </h1>
            <p className="max-w-sm mb-6">I made this little corner of the internet just for you.</p>
            <div className="flex flex-wrap justify-between items-center gap-6">
              <Link to="/about" className="btn">Explore Your Surprise</Link>
              <div className="hidden md:block [&>*]:!w-28"><Character who="lotso" /></div>
            </div>
          </section>
          <div className="order-first md:order-none relative md:pb-12 w-full max-w-md justify-self-center md:max-w-[max(16rem,calc((100vh_-_15rem)*0.8))]">
            <div className="absolute z-10 -top-4 left-1/3 w-24 h-8 bg-blush/70 rotate-3" />
            <SlidePhoto photos={herPhotos} caption="the one I love most" ratio="aspect-square md:aspect-[4/5]" className="-rotate-2 w-[84%] mx-auto md:mx-0 md:w-[88%]" />
            <SlidePhoto photos={ourPhotos} delay={4500} caption="that day, remember?" ratio="aspect-square" className="hidden md:block absolute bottom-0 right-0 w-2/5 rotate-6" />
            <div className="md:hidden absolute -bottom-6 right-0 [&>*]:!w-24"><Character who="lotso" /></div>
          </div>
        </div>
      </NetBackground>
    </>
  )
}


