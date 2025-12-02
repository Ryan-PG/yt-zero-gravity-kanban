import { getTasks } from './actions'
import PhysicsBoard from '@/components/PhysicsBoard'
import UIOverlay from '@/components/UIOverlay'

export default async function Home() {
  const tasks = await getTasks()

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      <PhysicsBoard initialTasks={tasks} />
      <UIOverlay tasks={tasks} />
    </main>
  )
}
