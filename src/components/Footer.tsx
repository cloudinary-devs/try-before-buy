import { Mail } from 'lucide-react';

// lucide-react 1.x removed brand logos, so social links are text labels.
const socialLinks = ['Facebook', 'Instagram', 'Pinterest'];

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-xl font-bold">ColorVision</h3>
            <p className="text-gray-300">Transform your space with confidence using our virtual paint visualizer.</p>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Shop', 'Gallery', 'About Us'].map((label) => (
                <li key={label}><a href="#" className="text-gray-300 hover:text-white">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Customer Service</h4>
            <ul className="space-y-2">
              {['Contact Us', 'FAQs', 'Shipping & Returns', 'Privacy Policy'].map((label) => (
                <li key={label}><a href="#" className="text-gray-300 hover:text-white">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Connect With Us</h4>
            <div className="mb-4 flex flex-wrap gap-x-4 gap-y-2">
              {socialLinks.map((label) => (
                <a key={label} href="#" className="text-gray-300 hover:text-white">{label}</a>
              ))}
              <a href="#" className="text-gray-300 hover:text-white" aria-label="Email us">
                <Mail className="h-6 w-6" />
              </a>
            </div>
            <label htmlFor="newsletter-email" className="text-gray-300">Subscribe to our newsletter</label>
            <form className="mt-2 flex" onSubmit={(e) => e.preventDefault()}>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your email"
                className="w-full min-w-0 rounded-l-md bg-white px-4 py-2 text-gray-800 focus:outline-hidden"
              />
              <button type="submit" className="cursor-pointer rounded-r-md bg-indigo-600 px-4 py-2 transition hover:bg-indigo-700">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} ColorVision. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
