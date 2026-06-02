import { useEffect, useState } from 'react'
import { DialRoot } from 'dialkit'
import 'dialkit/styles.css'
import { PrototypeSidebar } from './components/PrototypeSidebar'
import { PROTOTYPES } from './prototypes/registry'

function readHashId() {
  const id = window.location.hash.slice(1)
  return PROTOTYPES.some(p => p.id === id) ? id : PROTOTYPES[0].id
}

export default function App() {
  const [id, setId] = useState(readHashId)

  useEffect(() => {
    const onHash = () => setId(readHashId())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const current = PROTOTYPES.find(p => p.id === id) ?? PROTOTYPES[0]
  const Playground = current.Playground

  return (
    <div className="fixed inset-0 flex bg-white">
      {/* LEFT — prototype navigation */}
      <PrototypeSidebar items={PROTOTYPES} currentId={current.id} />

      {/* CENTER — the prototype preview */}
      <div className="flex-1 relative bg-stone-50/40 overflow-hidden">
        <Playground key={current.id} />
      </div>

      {/* RIGHT — config rail (DialKit, inline) */}
      <aside className="w-[300px] shrink-0 h-full border-l border-stone-200 bg-white overflow-y-auto">
        <DialRoot mode="inline" />
      </aside>
    </div>
  )
}
