/**
 * Home Page
 *
 * Demonstrates integration between Next.js frontend and Laravel backend
 */
import Link from 'next/link'
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Next.js + Express + Laravel
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Full Stack Developer Coding Assessment By OSM
            </p>
          </div>
          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Next.js Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-black dark:bg-white rounded-lg flex items-center justify-center">
                  <span className="text-white dark:text-black font-bold">N</span>
                </div>
                <h2 className="text-2xl font-bold ml-4 text-gray-900 dark:text-white">
                  Next.js 16
                </h2>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li> React Server Components</li>
                <li> TypeScript Support</li>
                <li> Tailwind CSS</li>
                <li> Turbopack</li>
              </ul>
            </div>
            {/* Express Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">E</span>
                </div>
                <h2 className="text-2xl font-bold ml-4 text-gray-900 dark:text-white">
                  Express.js
                </h2>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li> Custom Server</li>
                <li> Middleware Support</li>
                <li> CORS Configured</li>
                <li> API Proxy</li>
              </ul>
            </div>
            {/* Laravel Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">L</span>
                </div>
                <h2 className="text-2xl font-bold ml-4 text-gray-900 dark:text-white">
                  Laravel 12
                </h2>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li> RESTful API</li>
                <li> Eloquent ORM</li>
                <li> Authentication</li>
                <li> Validation</li>
              </ul>
            </div>
            {/* API Integration Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">API</span>
                </div>
                <h2 className="text-2xl font-bold ml-4 text-gray-900 dark:text-white">
                  Integration
                </h2>
              </div>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li> Axios Client</li>
                <li> Custom Hooks</li>
                <li> Error Handling</li>
                <li> Type Safety</li>
              </ul>
            </div>
          </div>
          {/* User Upload */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Upload Form
            </h3>
            <div className="grid gap-4">
              <Link
                href="/Components/upload"
                className="block p-4 bg-blue-50 dark:bg-gray-700 rounded-lg hover:bg-blue-100 dark:hover:bg-gray-600 transition"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                 Upload Form
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  This form will allow you to upload your files to the server and store them in the database.
                </p>
              </Link>
              <Link
                href="/Components/view-uploads"
                className="block p-4 bg-blue-50 dark:bg-gray-700 rounded-lg hover:bg-blue-100 dark:hover:bg-gray-600 transition"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                 Manaage Uploads
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  This will allow you to manage upload your uploads.
                </p>
              </Link>
            </div>
          </div>
          {/* Example Links */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Health Check
            </h3>
            <div className="grid gap-4">
              <Link
                  href="tests/api-test"
                  className="block p-4 bg-purple-50 dark:bg-gray-700 rounded-lg hover:bg-purple-100 dark:hover:bg-gray-600 transition"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  API Connection Test
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Test the connection between frontend and backend
                </p>
              </Link>
              <Link
                href="tests/fetch-users"
                className="block p-4 bg-blue-50 dark:bg-gray-700 rounded-lg hover:bg-blue-100 dark:hover:bg-gray-600 transition"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Fetch Users from Laravel
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Example of GET request to fetch data from Laravel backend
                </p>
              </Link>
              <Link
                href="tests/create-user"
                className="block p-4 bg-green-50 dark:bg-gray-700 rounded-lg hover:bg-green-100 dark:hover:bg-gray-600 transition"
              >
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Create User Form
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Example of POST request with form validation
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
