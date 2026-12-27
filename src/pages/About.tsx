import PhotoCard from '../components/PhotoCard'
import Character from '../components/CharacterDecoration'
import { personal } from '../data/personal'
export default function About() {
  return <>
    <div className="grid md:grid-cols-[2fr_3fr] gap-12">
      <PhotoCard src={personal.photo} caption={personal.name} className="-rotate-2 self-start" />
      <section>
        <h1>About you</h1><p className="text-lg mb-8">{personal.intro}</p>
        <h2>Why you’re special</h2><p className="mb-8">{personal.story}</p>
        <h2>Our moments</h2>
        <ol className="border-l-2 border-nick pl-6 mb-8">{personal.timeline.map((t, i) => <li key={i} className="mb-5"><span className="font-hand text-xl">{t.date}</span><br />{t.title}</li>)}</ol>
        <p className="font-hand text-3xl">{personal.message}</p>
      </section>
    </div>
    <div className="flex justify-end gap-4 mt-8"><Character who="nick" /><Character who="judy" /></div>
  </>
}