import Button from './components/Button'

function App() {
  return (
    <div className="min-h-screen bg-navy p-10">
      <h1 className="font-display text-5xl font-bold">Virginie Musau</h1>
      <p className="mt-2 text-muted">Web Designer &amp; Full-Stack Application Developer</p>
      <div className="mt-6 flex gap-4">
        <Button href="#projects">Explore My Work</Button>
        <Button href="#contact" variant="outline">Let&apos;s Work Together</Button>
      </div>
    </div>
  )
}

export default App