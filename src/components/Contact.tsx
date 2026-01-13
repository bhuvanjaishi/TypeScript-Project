const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white text-gray-800">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
        <form className="flex flex-col gap-4 max-w-md">
          <input type="text" placeholder="Your Name" className="p-3 border rounded"/>
          <input type="email" placeholder="Your Email" className="p-3 border rounded"/>
          <textarea placeholder="Your Message" className="p-3 border rounded"/>
          <button type="submit" className="bg-green-600 text-white font-bold py-3 rounded hover:bg-green-700 transition">Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
