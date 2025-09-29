"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Loader2, CheckCircle, AlertCircle } from "lucide-react"

interface FormData {
  fullName: string
  email: string
  phone: string
  doctor: string
  date: string
  time: string
  message: string
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  doctor?: string
  date?: string
  time?: string
}

export function AppointmentForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    time: "",
    message: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Full name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required"
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must be at least 2 characters"
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!/^\+?[\d\s\-$$$$]{8,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number"
    }

    // Doctor validation
    if (!formData.doctor) {
      newErrors.doctor = "Please select a doctor"
    }

    // Date validation
    if (!formData.date) {
      newErrors.date = "Please select a preferred date"
    } else {
      const selectedDate = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        newErrors.date = "Please select a future date"
      }
    }

    // Time validation
    if (!formData.time) {
      newErrors.time = "Please select a preferred time"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      console.log("Appointment form submitted:", formData)
      setIsSubmitted(true)

      // Reset form after successful submission
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        doctor: "",
        date: "",
        time: "",
        message: "",
      })
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="shadow-lg animate-in fade-in-50 duration-500">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h3 className="text-2xl font-bold text-foreground">Appointment Request Submitted!</h3>
            <p className="text-muted-foreground">
              Thank you for your appointment request. Our staff will contact you within 24 hours to confirm your
              appointment.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline" className="mt-4">
              Book Another Appointment
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-lg animate-in fade-in-50 duration-500">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl text-card-foreground">Schedule Your Appointment</CardTitle>
        <CardDescription className="text-muted-foreground">
          Fill out the form below and we'll confirm your appointment within 24 hours.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-medium text-card-foreground">
                Full Name *
              </label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                placeholder="Enter your full name"
                className={`focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
                  errors.fullName ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
                }`}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
              />
              {errors.fullName && (
                <p id="fullName-error" className="text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.fullName}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-card-foreground">
                Email Address *
              </label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="your@email.com"
                className={`focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
                  errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
                }`}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-card-foreground">
                Phone Number *
              </label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+213 123 456 789"
                className={`focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
                  errors.phone ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
                }`}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && (
                <p id="phone-error" className="text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="doctor" className="text-sm font-medium text-card-foreground">
                Select Doctor *
              </label>
              <Select value={formData.doctor} onValueChange={(value) => handleInputChange("doctor", value)}>
                <SelectTrigger
                  className={`focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
                    errors.doctor ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
                  }`}
                  aria-invalid={!!errors.doctor}
                  aria-describedby={errors.doctor ? "doctor-error" : undefined}
                >
                  <SelectValue placeholder="Choose a specialist" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="orthopedist">Dr. Ahmed Benali - Orthopedist</SelectItem>
                  <SelectItem value="pediatrician">Dr. Fatima Khelifi - Pediatrician</SelectItem>
                  <SelectItem value="surgeon">Dr. Karim Messaoudi - General Surgeon</SelectItem>
                </SelectContent>
              </Select>
              {errors.doctor && (
                <p id="doctor-error" className="text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.doctor}
                </p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-medium text-card-foreground">
                Preferred Date *
              </label>
              <div className="relative">
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className={`focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
                    errors.date ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
                  }`}
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
                <Calendar className="absolute right-3 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
              {errors.date && (
                <p id="date-error" className="text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.date}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="time" className="text-sm font-medium text-card-foreground">
                Preferred Time *
              </label>
              <Select value={formData.time} onValueChange={(value) => handleInputChange("time", value)}>
                <SelectTrigger
                  className={`focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
                    errors.time ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
                  }`}
                  aria-invalid={!!errors.time}
                  aria-describedby={errors.time ? "time-error" : undefined}
                >
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="09:00">09:00 AM</SelectItem>
                  <SelectItem value="10:00">10:00 AM</SelectItem>
                  <SelectItem value="11:00">11:00 AM</SelectItem>
                  <SelectItem value="14:00">02:00 PM</SelectItem>
                  <SelectItem value="15:00">03:00 PM</SelectItem>
                  <SelectItem value="16:00">04:00 PM</SelectItem>
                </SelectContent>
              </Select>
              {errors.time && (
                <p id="time-error" className="text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-4 w-4" />
                  {errors.time}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-card-foreground">
              Additional Message
            </label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              placeholder="Please describe your symptoms or reason for visit (optional)"
              rows={4}
              className="focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 text-lg font-medium"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              "Confirm Appointment"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
