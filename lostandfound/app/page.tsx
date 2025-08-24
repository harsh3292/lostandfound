import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Upload, Mail, Shield } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Search className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Campus Lost & Found</h1>
            </div>
            <div className="flex space-x-4">
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Lost Something? Found Something?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Help your fellow students by reporting lost and found items. Our platform makes it easy to reunite people
            with their belongings.
          </p>
        </div>

        {/* Main Action Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-red-600" />
              </div>
              <CardTitle className="text-2xl">Lost an Item?</CardTitle>
              <CardDescription>
                Report your lost item with details and photos to help others identify it
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link href="/report-lost">
                <Button size="lg" className="w-full bg-red-600 hover:bg-red-700">
                  Report Lost Item
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Upload className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Found an Item?</CardTitle>
              <CardDescription>
                Help someone by reporting the item you found with location and description
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link href="/report-found">
                <Button size="lg" className="w-full bg-green-600 hover:bg-green-700">
                  Report Found Item
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Search</h3>
            <p className="text-gray-600">Filter by category, location, and date to find your items quickly</p>
          </div>
          <div className="text-center">
            <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Secure Verification</h3>
            <p className="text-gray-600">Face verification ensures items go to the right owners</p>
          </div>
          <div className="text-center">
            <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <Mail className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Email Notifications</h3>
            <p className="text-gray-600">Get notified when potential matches are found</p>
          </div>
        </div>

        {/* Browse Items */}
        <div className="text-center">
          <Link href="/items">
            <Button variant="outline" size="lg">
              Browse All Items
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
