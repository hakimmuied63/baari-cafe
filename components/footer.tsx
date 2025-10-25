export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-sky-600 to-sky-700 text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-lg font-medium">
          Crafted by{" "}
          <a
            href="https://webvortex.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-sky-200 transition-colors"
          >
            Web Vortex
          </a>
        </p>
        <p className="text-sky-100 mt-2">© 2025 Baari Café. All rights reserved.</p>
      </div>
    </footer>
  )
}
