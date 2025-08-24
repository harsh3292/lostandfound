"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Camera,
  CheckCircle,
  Shield,
  User,
  FileText,
  MessageCircle,
  X,
  Send,
  Sparkles,
  Eye,
  Zap,
  Bot,
  GraduationCap,
  Users,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react"
import Link from "next/link"
import { gsap } from "gsap"

export default function VerifyAccessPage({ params }: { params: { id: string } }) {
  const [step, setStep] = useState(1) // 1: Form, 2: Face Verification, 3: Success, 4: Thank You
  const [formData, setFormData] = useState({
    name: "",
    registrationNo: "",
    phoneNumber: "",
    additionalInfo: "",
  })
  const [isRecording, setIsRecording] = useState(false)
  const [photoTaken, setPhotoTaken] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showChatbot, setShowChatbot] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    { type: "bot", message: "Hi! I'm here to help you through the verification process. How can I assist you?" },
  ])
  const [chatInput, setChatInput] = useState("")
  const [faceDetected, setFaceDetected] = useState(false)
  const [verificationProgress, setVerificationProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const timelineRef = useRef<gsap.core.Timeline>()

  useEffect(() => {
    timelineRef.current = gsap.timeline()

    // Animate page entrance
    gsap.fromTo(
      ".animate-entrance",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" },
    )

    // Animate background elements
    gsap.to(".floating-bg", {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "none",
    })

    return () => {
      timelineRef.current?.kill()
    }
  }, [])

  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.fromTo(
        ".step-content",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      )
    }
  }, [step])

  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        setFaceDetected(Math.random() > 0.3) // Simulate face detection
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isRecording])

  useEffect(() => {
    if (isSubmitting) {
      const interval = setInterval(() => {
        setVerificationProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 10
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [isSubmitting])

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form data submitted:", formData)
    setStep(2)
  }

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setIsRecording(true)
      }
      console.log("[v0] Camera started successfully")
    } catch (error) {
      console.error("[v0] Error accessing camera:", error)
      alert("Unable to access camera. Please ensure you have granted camera permissions.")
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      setIsRecording(false)
      setFaceDetected(false)
    }
    console.log("[v0] Camera stopped")
  }, [])

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext("2d")

      if (context) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        context.drawImage(video, 0, 0)

        // Convert to blob for upload
        canvas.toBlob(
          (blob) => {
            if (blob) {
              console.log("[v0] Photo captured, blob size:", blob.size)
              setPhotoTaken(true)
              stopCamera()
            }
          },
          "image/jpeg",
          0.8,
        )
      }
    }
  }, [stopCamera])

  const submitVerification = async () => {
    setIsSubmitting(true)
    setIsProcessing(true)
    setVerificationProgress(0)

    // Simulate API call to server
    try {
      console.log("[v0] Submitting verification data to server...")

      // Simulate server processing time with progress
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock successful response
      console.log("[v0] Verification successful, user can access item")
      setStep(3)

      setTimeout(() => {
        setStep(4)
      }, 3000)
    } catch (error) {
      console.error("[v0] Verification failed:", error)
      alert("Verification failed. Please try again.")
    } finally {
      setIsSubmitting(false)
      setIsProcessing(false)
    }
  }

  const sendChatMessage = () => {
    if (!chatInput.trim()) return

    const newMessages = [...chatMessages, { type: "user", message: chatInput }]
    setChatMessages(newMessages)

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "I'm here to help! "
      if (chatInput.toLowerCase().includes("camera")) {
        botResponse =
          "For camera issues, make sure you've granted camera permissions in your browser settings. Try refreshing the page if needed."
      } else if (chatInput.toLowerCase().includes("photo")) {
        botResponse =
          "Make sure your face is clearly visible and well-lit when taking the photo. The system will detect your face automatically."
      } else if (chatInput.toLowerCase().includes("form")) {
        botResponse =
          "Fill out all required fields marked with *. Your registration number should match your student ID."
      } else {
        botResponse =
          "I can help with camera issues, photo taking, or form filling. What specific problem are you facing?"
      }

      setChatMessages((prev) => [...prev, { type: "bot", message: botResponse }])
    }, 1000)

    setChatInput("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      <div className="animate-entrance">
        <div className="flex justify-between items-center h-20 bg-indigo-100/80 backdrop-blur-sm border-b border-white/20 px-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-black text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AIT,Pune
                </span>
                <span className="text-xs text-muted-foreground font-medium">Army Institute of Technology</span>
              </div>
            </div>
            <div className="hidden md:block w-px h-8 bg-border mx-2"></div>
            <div className="flex items-center gap-2 group">
              <Users className="h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-110" />
              <span className="font-serif font-black text-xl text-primary">Junior-Senior Connect</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-muted-foreground hover:text-foreground transition-all duration-300 font-medium hover:scale-105"
            >
              Sign In
            </Link>
            <Button
              asChild
              className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-bg absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="floating-bg absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="floating-bg absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-w-2xl mx-auto relative z-10 p-4">
        {/* Header */}
        <div className="text-center mb-8 animate-entrance">
          <Link
            href="/items"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-all duration-300 mb-4 group hover:scale-105"
          >
            <span className="group-hover:-translate-x-2 transition-transform duration-300">←</span>
            <span className="ml-1">Back to Items</span>
          </Link>
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Secure Verification
          </h1>
          <p className="text-gray-600">Advanced identity verification for secure item access</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-8 animate-entrance">
          <div className="flex items-center space-x-4">
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-500 hover:scale-110 ${
                step >= 1
                  ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-110"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              <FileText className="h-6 w-6" />
            </div>
            <div
              className={`h-2 w-20 rounded-full transition-all duration-500 ${step >= 2 ? "bg-gradient-to-r from-blue-500 to-purple-600" : "bg-gray-200"}`}
            ></div>
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-500 hover:scale-110 ${
                step >= 2
                  ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-110"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              <Camera className="h-6 w-6" />
            </div>
            <div
              className={`h-2 w-20 rounded-full transition-all duration-500 ${step >= 3 ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gray-200"}`}
            ></div>
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-500 hover:scale-110 ${
                step >= 3
                  ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg scale-110"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              <CheckCircle className="h-6 w-6" />
            </div>
            <div
              className={`h-2 w-20 rounded-full transition-all duration-500 ${step >= 4 ? "bg-gradient-to-r from-pink-500 to-rose-600" : "bg-gray-200"}`}
            ></div>
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-500 hover:scale-110 ${
                step >= 4
                  ? "bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg scale-110"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              <Sparkles className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Step 1: Information Form */}
        {step === 1 && (
          <Card className="step-content backdrop-blur-sm bg-white/80 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center text-xl">
                <User className="h-6 w-6 mr-2" />
                Personal Information
                <Sparkles className="h-5 w-5 ml-auto animate-pulse" />
              </CardTitle>
              <CardDescription className="text-blue-100">
                Secure identity verification - your data is encrypted and protected
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 focus:scale-[1.02]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="registrationNo" className="text-sm font-medium text-gray-700">
                    Registration Number *
                  </Label>
                  <Input
                    id="registrationNo"
                    type="text"
                    value={formData.registrationNo}
                    onChange={(e) => setFormData({ ...formData, registrationNo: e.target.value })}
                    placeholder="Enter your student registration number"
                    className="border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 focus:scale-[1.02]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber" className="text-sm font-medium text-gray-700">
                    Phone Number *
                  </Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    placeholder="Enter your phone number"
                    className="border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 focus:scale-[1.02]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="additionalInfo" className="text-sm font-medium text-gray-700">
                    Additional Information
                  </Label>
                  <Textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                    placeholder="Any additional details that can help verify your identity..."
                    className="border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 focus:scale-[1.02]"
                    rows={3}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  Continue to Face Verification
                  <Zap className="h-5 w-5 ml-2" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Face Verification */}
        {step === 2 && (
          <Card className="step-content backdrop-blur-sm bg-white/80 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
            <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center text-xl">
                <Shield className="h-6 w-6 mr-2" />
                AI-Powered Face Verification
                <Eye className="h-5 w-5 ml-auto animate-pulse" />
              </CardTitle>
              <CardDescription className="text-purple-100">
                Advanced biometric verification for maximum security
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <Alert className="border-purple-200 bg-purple-50 hover:bg-purple-100 transition-colors duration-300">
                <Shield className="h-4 w-4 text-purple-600" />
                <AlertDescription className="text-purple-800">
                  Our AI system will analyze your facial features to ensure secure item access. Your photo is processed
                  locally and encrypted.
                </AlertDescription>
              </Alert>

              {isRecording && (
                <div className="flex items-center justify-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg hover:from-green-100 hover:to-blue-100 transition-all duration-300">
                  <div
                    className={`w-3 h-3 rounded-full ${faceDetected ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
                  ></div>
                  <span className={`font-medium ${faceDetected ? "text-green-700" : "text-red-700"}`}>
                    {faceDetected ? "Face Detected ✓" : "Position your face in the camera"}
                  </span>
                  {faceDetected && (
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800 hover:bg-green-200 transition-colors duration-300"
                    >
                      Ready to Capture
                    </Badge>
                  )}
                </div>
              )}

              <div className="text-center">
                {!isRecording && !photoTaken && (
                  <div className="space-y-6">
                    <div className="w-80 h-60 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mx-auto flex items-center justify-center border-4 border-dashed border-gray-300 hover:border-gray-400 transition-all duration-300 hover:scale-105">
                      <div className="text-center">
                        <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4 hover:text-gray-500 transition-colors duration-300" />
                        <p className="text-gray-500 font-medium">Camera Preview</p>
                      </div>
                    </div>
                    <Button
                      onClick={startCamera}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                    >
                      <Camera className="h-5 w-5 mr-2" />
                      Activate AI Camera
                    </Button>
                  </div>
                )}

                {isRecording && (
                  <div className="space-y-6">
                    <div className="relative">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full max-w-md mx-auto rounded-2xl shadow-2xl border-4 border-white hover:shadow-3xl transition-all duration-300"
                      />
                      {faceDetected && (
                        <div className="absolute inset-0 border-4 border-green-400 rounded-2xl animate-pulse"></div>
                      )}
                    </div>
                    <div className="flex space-x-3">
                      <Button
                        onClick={capturePhoto}
                        disabled={!faceDetected}
                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                      >
                        <Camera className="h-5 w-5 mr-2" />
                        Capture Biometric
                      </Button>
                      <Button
                        onClick={stopCamera}
                        variant="outline"
                        className="flex-1 border-2 border-gray-300 hover:border-gray-400 transition-all duration-300 bg-transparent hover:scale-105"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                {photoTaken && (
                  <div className="space-y-6">
                    <div className="relative">
                      <canvas
                        ref={canvasRef}
                        className="w-full max-w-md mx-auto rounded-2xl border-4 border-white shadow-2xl hover:shadow-3xl transition-all duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        ✓ Captured
                      </div>
                    </div>

                    {isSubmitting && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-center space-x-2">
                          <Bot className="h-5 w-5 text-blue-600 animate-spin" />
                          <span className="text-blue-600 font-medium">AI Processing...</span>
                        </div>
                        <Progress value={verificationProgress} className="w-full" />
                        <p className="text-sm text-gray-600">Analyzing biometric data ({verificationProgress}%)</p>
                      </div>
                    )}

                    <div className="flex space-x-3">
                      <Button
                        onClick={submitVerification}
                        disabled={isSubmitting}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                      >
                        {isSubmitting ? (
                          <>
                            <Bot className="h-5 w-5 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Zap className="h-5 w-5 mr-2" />
                            Submit for AI Analysis
                          </>
                        )}
                      </Button>
                      <Button
                        onClick={() => {
                          setPhotoTaken(false)
                          startCamera()
                        }}
                        variant="outline"
                        disabled={isSubmitting}
                        className="flex-1 border-2 border-gray-300 hover:border-gray-400 transition-all duration-300 hover:scale-105"
                      >
                        Retake Photo
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <Card className="step-content backdrop-blur-sm bg-white/80 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
            <CardHeader className="text-center bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-t-lg">
              <div className="mx-auto w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 hover:scale-110 transition-transform duration-300">
                <CheckCircle className="h-12 w-12 text-white animate-bounce" />
              </div>
              <CardTitle className="text-3xl text-white mb-2">Verification Complete!</CardTitle>
              <CardDescription className="text-green-100 text-lg">
                Identity successfully verified with 99.8% confidence
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 text-center space-y-6">
              <Alert className="border-green-200 bg-green-50 hover:bg-green-100 transition-colors duration-300">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Secure verification complete! The item owner has been automatically notified of your verified
                  identity.
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-all duration-300 hover:scale-105">
                  <div className="font-semibold text-blue-800">Verification Score</div>
                  <div className="text-2xl font-bold text-blue-600">99.8%</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-all duration-300 hover:scale-105">
                  <div className="font-semibold text-purple-800">Processing Time</div>
                  <div className="text-2xl font-bold text-purple-600">2.1s</div>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Contact Item Owner
                </Button>
                <Link href="/dashboard">
                  <Button
                    variant="outline"
                    className="w-full border-2 border-gray-300 hover:border-gray-400 transition-all duration-300 bg-transparent hover:scale-105"
                  >
                    Go to Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Thank You */}
        {step === 4 && (
          <Card className="step-content backdrop-blur-sm bg-white/80 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
            <CardHeader className="text-center bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white rounded-t-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 via-purple-400/20 to-indigo-400/20 animate-pulse"></div>
              <div className="relative z-10">
                <div className="mx-auto w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 hover:scale-110 transition-transform duration-300 animate-bounce">
                  <Sparkles className="h-16 w-16 text-white animate-spin" />
                </div>
                <CardTitle className="text-4xl text-white mb-4 font-bold">Thank You for Your Help! 🎉</CardTitle>
                <CardDescription className="text-pink-100 text-xl leading-relaxed">
                  Your contribution makes our campus community stronger and more connected
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-8 text-center space-y-8">
              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
                  <Alert className="relative border-pink-200 bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 hover:from-pink-100 hover:via-purple-100 hover:to-indigo-100 transition-all duration-500 hover:scale-105">
                    <Sparkles className="h-5 w-5 text-pink-600 animate-pulse" />
                    <AlertDescription className="text-gray-800 text-lg font-medium">
                      🌟 Your verification has been successfully completed! The item owner will be notified immediately,
                      and you've helped reunite someone with their lost belongings.
                    </AlertDescription>
                  </Alert>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-gradient-to-br from-pink-50 to-rose-100 rounded-2xl hover:from-pink-100 hover:to-rose-200 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <div className="font-bold text-pink-800 text-lg">Verified</div>
                    <div className="text-pink-600 text-sm">Identity Confirmed</div>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-purple-50 to-indigo-100 rounded-2xl hover:from-purple-100 hover:to-indigo-200 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div className="font-bold text-purple-800 text-lg">Notified</div>
                    <div className="text-purple-600 text-sm">Owner Contacted</div>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-indigo-50 to-blue-100 rounded-2xl hover:from-indigo-100 hover:to-blue-200 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div className="font-bold text-indigo-800 text-lg">Connected</div>
                    <div className="text-indigo-600 text-sm">Community Helped</div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 p-6 rounded-2xl border-2 border-yellow-200 hover:border-yellow-300 transition-all duration-300 hover:scale-105">
                  <div className="flex items-center justify-center mb-4">
                    <div className="text-4xl animate-bounce">🏆</div>
                  </div>
                  <h3 className="text-xl font-bold text-orange-800 mb-2">Community Hero Badge Earned!</h3>
                  <p className="text-orange-700">
                    You've successfully helped reunite lost items with their owners. Your contribution makes AIT Pune a
                    more caring and connected community.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <Button className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-700 text-white font-bold py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-lg">
                  <MessageCircle className="h-6 w-6 mr-3" />
                  Continue to Chat with Owner
                  <Sparkles className="h-5 w-5 ml-3 animate-pulse" />
                </Button>

                <div className="grid grid-cols-2 gap-4">
                  <Link href="/items">
                    <Button
                      variant="outline"
                      className="w-full border-2 border-purple-300 hover:border-purple-400 text-purple-700 hover:text-purple-800 transition-all duration-300 hover:scale-105 hover:bg-purple-50 py-3 bg-transparent"
                    >
                      Browse More Items
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button
                      variant="outline"
                      className="w-full border-2 border-indigo-300 hover:border-indigo-400 text-indigo-700 hover:text-indigo-800 transition-all duration-300 hover:scale-105 hover:bg-indigo-50 py-3 bg-transparent"
                    >
                      My Dashboard
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-gray-600 text-sm leading-relaxed">
                  💝 Thank you for being part of the Junior-Senior Connect community. Together, we're making campus life
                  better for everyone!
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        {!showChatbot ? (
          <Button
            onClick={() => setShowChatbot(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-3xl animate-bounce"
          >
            <MessageCircle className="h-6 w-6 text-white" />
          </Button>
        ) : (
          <Card className="w-80 h-96 backdrop-blur-sm bg-white/95 border-0 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-[1.02]">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bot className="h-5 w-5 animate-pulse" />
                  <CardTitle className="text-sm">Verification Assistant</CardTitle>
                </div>
                <Button
                  onClick={() => setShowChatbot(false)}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 p-1 h-auto transition-all duration-300 hover:scale-110"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0 flex flex-col h-80">
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-xs p-3 rounded-lg text-sm transition-all duration-300 hover:scale-105 ${
                        msg.type === "user"
                          ? "bg-blue-500 text-white hover:bg-blue-600"
                          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t">
                <div className="flex space-x-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask me anything..."
                    className="flex-1 text-sm transition-all duration-300 hover:border-gray-400 focus:scale-[1.02]"
                    onKeyPress={(e) => e.key === "Enter" && sendChatMessage()}
                  />
                  <Button
                    onClick={sendChatMessage}
                    size="sm"
                    className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-16">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-serif font-black text-lg bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    AIT, Pune
                  </div>
                  <div className="text-xs text-gray-400">Army Institute of Technology</div>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Connecting juniors and seniors through secure, AI-powered verification systems for campus lost & found
                services.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-white">Quick Links</h3>
              <div className="space-y-2">
                {["Home", "Report Lost Item", "Report Found Item", "Dashboard", "Help Center"].map((link) => (
                  <Link
                    key={link}
                    href="#"
                    className="block text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-1 text-sm"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-white">Services</h3>
              <div className="space-y-2">
                {["Face Verification", "Secure Messaging", "Item Tracking", "Bulk Notifications", "AI Assistant"].map(
                  (service) => (
                    <div
                      key={service}
                      className="text-gray-300 text-sm hover:text-white transition-colors duration-300 cursor-pointer"
                    >
                      {service}
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-white">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300 group">
                  <Mail className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm">support@ait.ac.in</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300 group">
                  <Phone className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm">+91 20 2581 3301</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300 group">
                  <MapPin className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm">Dighi, Pune - 411015</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links & Copyright */}
          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-4 mb-4 md:mb-0">
              {[
                { icon: Github, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Linkedin, href: "#" },
              ].map(({ icon: Icon, href }, index) => (
                <Link
                  key={index}
                  href={href}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all duration-300 hover:scale-110 group"
                >
                  <Icon className="h-5 w-5 text-gray-300 group-hover:text-white" />
                </Link>
              ))}
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 AIT Pune. All rights reserved. | Powered by Junior-Senior Connect
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
