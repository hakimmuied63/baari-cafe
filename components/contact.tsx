"use client"

import { useEffect, useState } from "react"
import { Mail, Phone, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react"

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("contact")
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return (
    <section
      id="contact-content"
      className={`py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get in Touch</h2>
        <p className="text-lg text-gray-600">We'd love to hear from you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div
            className={`flex items-start gap-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: isVisible ? "100ms" : "0ms" }}
          >
            <div className="bg-sky-100 p-3 rounded-lg">
              <Phone className="text-sky-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">Phone</h3>
              <p className="text-gray-600">+91 9717725650</p>
            </div>
          </div>

          <div
            className={`flex items-start gap-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: isVisible ? "200ms" : "0ms" }}
          >
            <div className="bg-sky-100 p-3 rounded-lg">
              <Mail className="text-sky-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">Email</h3>
              <p className="text-gray-600">hello@baaricafe.com</p>
            </div>
          </div>

          <div
            className={`flex items-start gap-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: isVisible ? "300ms" : "0ms" }}
          >
            <div className="bg-sky-100 p-3 rounded-lg">
              <MapPin className="text-sky-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">Location</h3>
              <p className="text-gray-600"> champa gali, Lane 3, Westend Marg, Saidulajab, Saket, Delhi, India 110030</p>
            </div>
          </div>

          {/* Social Links */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: isVisible ? "400ms" : "0ms" }}
          >
            <h3 className="font-bold text-lg text-gray-900 mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sky-100 hover:bg-sky-500 text-sky-600 hover:text-white p-3 rounded-lg transition-all"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://www.instagram.com/baari.cafe?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sky-100 hover:bg-sky-500 text-sky-600 hover:text-white p-3 rounded-lg transition-all"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://wa.me/9717725650"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sky-100 hover:bg-sky-500 text-sky-600 hover:text-white p-3 rounded-lg transition-all"
              >
                <MessageCircle size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div
          className={`rounded-lg overflow-hidden shadow-lg h-96 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: isVisible ? "500ms" : "0ms" }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.7503406385686!2d77.2002447!3d28.5171582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce11c0dda5653%3A0x8a5bd659a1e87c79!2sBaariCafe!5e0!3m2!1snl!2sin!4v1761411930175!5m2!1snl!2sin"
               width="100%"
               height="450"
               style={{ border: 0 }}
               allowFullScreen
              loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  )
}
