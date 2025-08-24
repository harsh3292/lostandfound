"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Mail, Upload, Send, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"

interface EmailStatus {
  email: string
  status: "pending" | "success" | "failed"
  error?: string
}

export default function BulkEmailPage() {
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [csvData, setCsvData] = useState<any[]>([])
  const [emailTemplate, setEmailTemplate] = useState(`Hello {{name}},

We found an item that might belong to you: {{item}}

Location found: {{location}}
Date found: {{date}}

Please visit our Campus Lost & Found portal to verify and claim your item.

Best regards,
Campus Lost & Found Team`)

  const [emailjsConfig, setEmailjsConfig] = useState({
    serviceId: "",
    templateId: "",
    publicKey: "",
  })

  const [emailStatuses, setEmailStatuses] = useState<EmailStatus[]>([])
  const [isSending, setIsSending] = useState(false)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === "text/csv") {
      setCsvFile(file)

      // Parse CSV file
      const reader = new FileReader()
      reader.onload = (event) => {
        const csv = event.target?.result as string
        const lines = csv.split("\n")
        const headers = lines[0].split(",").map((h) => h.trim())

        const data = lines
          .slice(1)
          .filter((line) => line.trim())
          .map((line) => {
            const values = line.split(",").map((v) => v.trim())
            const obj: any = {}
            headers.forEach((header, index) => {
              obj[header] = values[index] || ""
            })
            return obj
          })

        setCsvData(data)
        console.log("[v0] CSV data parsed:", data)
      }
      reader.readAsText(file)
    }
  }

  const replaceTemplateVariables = (template: string, data: any) => {
    let result = template
    Object.keys(data).forEach((key) => {
      const regex = new RegExp(`{{${key}}}`, "g")
      result = result.replace(regex, data[key] || "")
    })
    return result
  }

  const sendBulkEmails = async () => {
    if (!csvData.length || !emailjsConfig.serviceId || !emailjsConfig.templateId || !emailjsConfig.publicKey) {
      alert("Please upload CSV file and configure EmailJS settings")
      return
    }

    setIsSending(true)
    const statuses: EmailStatus[] = csvData.map((row) => ({
      email: row.email || "",
      status: "pending",
    }))
    setEmailStatuses(statuses)

    // Simulate sending emails (replace with actual EmailJS implementation)
    for (let i = 0; i < csvData.length; i++) {
      const row = csvData[i]
      const personalizedMessage = replaceTemplateVariables(emailTemplate, row)

      try {
        console.log(`[v0] Sending email to ${row.email}:`, personalizedMessage)

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock success/failure (90% success rate)
        const success = Math.random() > 0.1

        setEmailStatuses((prev) =>
          prev.map((status, index) =>
            index === i
              ? {
                  ...status,
                  status: success ? "success" : "failed",
                  error: success ? undefined : "Failed to send email",
                }
              : status,
          ),
        )

        console.log(`[v0] Email ${success ? "sent successfully" : "failed"} to ${row.email}`)
      } catch (error) {
        console.error(`[v0] Error sending email to ${row.email}:`, error)
        setEmailStatuses((prev) =>
          prev.map((status, index) => (index === i ? { ...status, status: "failed", error: "Network error" } : status)),
        )
      }
    }

    setIsSending(false)
    console.log("[v0] Bulk email sending completed")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-purple-600 hover:underline mb-4">
            ← Back to Home
          </Link>
          <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <Mail className="h-8 w-8 text-purple-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bulk Email Sender</h1>
          <p className="text-gray-600">Send personalized emails to multiple recipients using CSV data</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Configuration */}
          <div className="space-y-6">
            {/* CSV Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="h-5 w-5 mr-2" />
                  Upload CSV File
                </CardTitle>
                <CardDescription>Upload a CSV file with email addresses and other data fields</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Input type="file" accept=".csv" onChange={handleFileUpload} />
                  {csvFile && (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Loaded {csvData.length} records from {csvFile.name}
                      </AlertDescription>
                    </Alert>
                  )}
                  {csvData.length > 0 && (
                    <div className="text-sm">
                      <p className="font-medium mb-2">Available fields:</p>
                      <div className="flex flex-wrap gap-1">
                        {Object.keys(csvData[0]).map((key) => (
                          <Badge key={key} variant="outline">
                            {`{{${key}}}`}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* EmailJS Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>EmailJS Configuration</CardTitle>
                <CardDescription>Configure your EmailJS service settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="serviceId">Service ID</Label>
                  <Input
                    id="serviceId"
                    value={emailjsConfig.serviceId}
                    onChange={(e) => setEmailjsConfig({ ...emailjsConfig, serviceId: e.target.value })}
                    placeholder="your_service_id"
                  />
                </div>
                <div>
                  <Label htmlFor="templateId">Template ID</Label>
                  <Input
                    id="templateId"
                    value={emailjsConfig.templateId}
                    onChange={(e) => setEmailjsConfig({ ...emailjsConfig, templateId: e.target.value })}
                    placeholder="your_template_id"
                  />
                </div>
                <div>
                  <Label htmlFor="publicKey">Public Key</Label>
                  <Input
                    id="publicKey"
                    value={emailjsConfig.publicKey}
                    onChange={(e) => setEmailjsConfig({ ...emailjsConfig, publicKey: e.target.value })}
                    placeholder="your_public_key"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Email Template */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Email Template</CardTitle>
                <CardDescription>Write your email template using variables from your CSV</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={emailTemplate}
                  onChange={(e) => setEmailTemplate(e.target.value)}
                  rows={12}
                  placeholder="Write your email template here..."
                />
              </CardContent>
            </Card>

            {/* Preview */}
            {csvData.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                  <CardDescription>Preview of the first email with actual data</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 p-4 rounded-lg text-sm whitespace-pre-wrap">
                    {replaceTemplateVariables(emailTemplate, csvData[0])}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Send Button */}
        <div className="mt-8 text-center">
          <Button
            onClick={sendBulkEmails}
            disabled={isSending || !csvData.length}
            size="lg"
            className="bg-purple-600 hover:bg-purple-700"
          >
            <Send className="h-5 w-5 mr-2" />
            {isSending ? "Sending Emails..." : `Send ${csvData.length} Emails`}
          </Button>
        </div>

        {/* Email Status */}
        {emailStatuses.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Email Status</CardTitle>
              <CardDescription>Status of each email sent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {emailStatuses.map((status, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{status.email}</span>
                    <div className="flex items-center">
                      {status.status === "pending" && <Badge variant="outline">Pending</Badge>}
                      {status.status === "success" && (
                        <Badge className="bg-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Success
                        </Badge>
                      )}
                      {status.status === "failed" && (
                        <Badge variant="destructive">
                          <XCircle className="h-3 w-3 mr-1" />
                          Failed
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
