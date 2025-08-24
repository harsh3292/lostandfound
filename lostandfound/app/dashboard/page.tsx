"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, MapPin, Calendar, CheckCircle } from "lucide-react"
import Link from "next/link"

// Mock user data
const mockUserItems = {
  lost: [
    {
      id: 1,
      title: "iPhone 14 Pro",
      description: "Black iPhone 14 Pro with blue case",
      category: "electronics",
      location: "Library 2nd Floor",
      date: "2024-01-15",
      status: "active",
      matches: 2,
    },
    {
      id: 2,
      title: "Chemistry Textbook",
      description: "Organic Chemistry 8th Edition",
      category: "books",
      location: "Science Building",
      date: "2024-01-10",
      status: "recovered",
      matches: 0,
    },
  ],
  found: [
    {
      id: 3,
      title: "Red Backpack",
      description: "Red Jansport backpack with math textbooks",
      category: "accessories",
      location: "Student Center",
      date: "2024-01-14",
      status: "active",
      inquiries: 3,
    },
  ],
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("lost")

  const markAsRecovered = (id: number) => {
    console.log(`[v0] Marking item ${id} as recovered`)
    // Handle marking item as recovered
  }

  const markAsReturned = (id: number) => {
    console.log(`[v0] Marking item ${id} as returned`)
    // Handle marking item as returned
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link href="/" className="flex items-center">
              <Search className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Campus Lost & Found</h1>
            </Link>
            <div className="flex space-x-4">
              <Link href="/items">
                <Button variant="outline">Browse Items</Button>
              </Link>
              <Link href="/bulk-email">
                <Button variant="outline">Bulk Email</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">My Dashboard</h2>
          <p className="text-gray-600">Manage your reported items and track their status</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Link href="/report-lost">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="flex items-center p-6">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                  <Search className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Report Lost Item</h3>
                  <p className="text-sm text-gray-600">Lost something? Report it here</p>
                </div>
                <Plus className="h-5 w-5 ml-auto text-gray-400" />
              </CardContent>
            </Card>
          </Link>

          <Link href="/report-found">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="flex items-center p-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <Plus className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Report Found Item</h3>
                  <p className="text-sm text-gray-600">Found something? Help someone out</p>
                </div>
                <Plus className="h-5 w-5 ml-auto text-gray-400" />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Items Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="lost">My Lost Items ({mockUserItems.lost.length})</TabsTrigger>
            <TabsTrigger value="found">My Found Items ({mockUserItems.found.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="lost" className="mt-6">
            <div className="grid gap-6">
              {mockUserItems.lost.map((item) => (
                <Card key={item.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant={item.status === "recovered" ? "default" : "destructive"}>
                          {item.status === "recovered" ? "Recovered" : "Lost"}
                        </Badge>
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {item.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(item.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Search className="h-4 w-4 mr-2" />
                        {item.matches} potential matches
                      </div>
                    </div>

                    {item.status === "active" && (
                      <div className="flex space-x-2">
                        <Button onClick={() => markAsRecovered(item.id)} className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark as Recovered
                        </Button>
                        <Button variant="outline">View Matches</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="found" className="mt-6">
            <div className="grid gap-6">
              {mockUserItems.found.map((item) => (
                <Card key={item.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                      </div>
                      <div className="flex space-x-2">
                        <Badge className="bg-green-600">Found</Badge>
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {item.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(item.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Search className="h-4 w-4 mr-2" />
                        {item.inquiries} inquiries
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button onClick={() => markAsReturned(item.id)} className="bg-blue-600 hover:bg-blue-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark as Returned
                      </Button>
                      <Button variant="outline">View Inquiries</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
