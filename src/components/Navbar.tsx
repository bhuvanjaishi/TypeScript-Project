import { useState } from 'react'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold text-green-600">MyPortfolio</div>
        <div className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-green-600">Home</a>
          <a href="#about" className="hover:text-green-600">About</a>
          <a href="#skills" className="hover:text-green-600">Skills</a>
          <a href="#portfolio" className="hover:text-green-600">Portfolio</a>
          <a href="#contact" className="hover:text-green-600">Contact</a>
        </div>
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            <span className="text-2xl">&#9776;</span>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white flex flex-col space-y-4 p-4">
          <a href="#home" className="hover:text-green-600">Home</a>
          <a href="#about" className="hover:text-green-600">About</a>
          <a href="#skills" className="hover:text-green-600">Skills</a>
          <a href="#portfolio" className="hover:text-green-600">Portfolio</a>
          <a href="#contact" className="hover:text-green-600">Contact</a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
