const Hero = () => {
  return (
    <section id="home" className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-green-400 to-blue-500 text-white">
      <h1 className="text-5xl font-bold mb-4">Hi, I'm Bhuvan</h1>
      <p className="text-xl mb-6">Full-Stack Developer | React | Node | Tailwind | TypeScript</p>
      <a href="#portfolio" className="bg-white text-green-600 font-bold px-6 py-3 rounded-full hover:bg-green-600 hover:text-white transition">View My Work</a>
    </section>
  )
}

export default Hero
