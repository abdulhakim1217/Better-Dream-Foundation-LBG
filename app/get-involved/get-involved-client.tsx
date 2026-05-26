'use client'

import React from "react"

import { useState } from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Heart, Users, DollarSign, Calendar, Globe, Handshake, ArrowRight, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"

function VolunteerForm() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interest: '',
    availability: '',
    skills: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/volunteers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || 'Failed to submit application')
        return
      }

      setSuccess(true)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        interest: '',
        availability: '',
        skills: '',
      })

      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error occurred'
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {success && (
        <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <p className="text-green-800 dark:text-green-200">Application submitted successfully! We'll be in touch soon.</p>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <AlertCircle className="h-5 w-5 text-red-600" />
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">First Name</label>
          <Input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter your first name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Last Name</label>
          <Input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter your last name"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Email Address</label>
        <Input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Phone Number</label>
        <Input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Area of Interest</label>
        <select
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          required
        >
          <option value="">Select your area of interest</option>
          <option value="education">Education</option>
          <option value="healthcare">Healthcare</option>
          <option value="environment">Environment</option>
          <option value="community">Community Development</option>
          <option value="women">Women Empowerment</option>
          <option value="emergency">Emergency Relief</option>
          <option value="fundraising">Fundraising</option>
          <option value="marketing">Marketing & Communications</option>
          <option value="admin">Administrative Support</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Availability</label>
        <select
          name="availability"
          value={formData.availability}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          required
        >
          <option value="">Select your availability</option>
          <option value="weekdays">Weekdays</option>
          <option value="weekends">Weekends</option>
          <option value="both">Both Weekdays and Weekends</option>
          <option value="flexible">Flexible</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Skills & Experience</label>
        <Textarea
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="Tell us about your relevant skills, experience, and what motivates you to volunteer with us"
          rows={4}
          required
        />
      </div>

      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-lg py-3" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Application'}
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </form>
  )
}

export default function GetInvolvedClient() {
  const ways = [
    {
      title: "Volunteer",
      description:
        "Join our team of dedicated volunteers and contribute your skills to make a direct impact on our programs.",
    },
    {
      title: "Donate",
      description:
        "Support our programs with a financial contribution. Every donation, no matter the size, makes a difference.",
    },
    {
      title: "Fundraise",
      description: "Organize fundraising events or campaigns in your community to support our mission.",
    },
    {
      title: "Spread Awareness",
      description: "Help us reach more people by sharing our mission on social media and with your network.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Get Involved</h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/80">
              Join our mission to create positive change. There are many ways you can make a difference in communities
              worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Ways to Make a Difference
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Whether you have time, skills, or resources to share, there's a perfect way for you to contribute to our
              mission.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Volunteer</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Join our team of dedicated volunteers and contribute your skills to make a direct impact on our
                  programs.
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90">Become a Volunteer</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Donate</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Support our programs with a financial contribution. Every donation, no matter the size, makes a
                  difference.
                </p>
                <Link href="/donate">
                  <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-primary">Donate Now</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Fundraise</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Organize fundraising events or campaigns in your community to support our mission.
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Start Fundraising
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Attend Events</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Join our events, workshops, and awareness campaigns to learn more and show your support.
                </p>
                <Link href="/news">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Events
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Spread Awareness</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Help us reach more people by sharing our mission on social media and with your network.
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Share Our Mission
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Handshake className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Corporate Partnership</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Partner with us as a corporate sponsor to amplify your social impact and support our programs.
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Partner With Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Volunteer Application Form */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Volunteer Application
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Ready to make a difference? Fill out the form below to get started.
              </p>
            </div>

            <Card>
              <CardContent className="p-8">
                <VolunteerForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Volunteer Impact Stories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Hear from our volunteers about their experiences and the impact they've made.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">Solomon Timothy</h3>
                  <p className="text-sm text-gray-500">Education Volunteer</p>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm italic">
                  "Volunteering with Better Dream Foundation has been life-changing. Seeing the joy on children's faces
                  when they learn something new is incredibly rewarding."
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Heart className="h-8 w-8 text-yellow-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Shaibu Hudaida (Princess)</h3>
                  <p className="text-sm text-gray-500">Healthcare Volunteer</p>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm italic">
                  "The mobile health clinic program allowed me to use my medical skills to help underserved communities.
                  It's been an honor to serve."
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Globe className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">Fusieni Abdul-Sammed</h3>
                  <p className="text-sm text-gray-500">Environmental Volunteer</p>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm italic">
                  "Working on the clean water initiative opened my eyes to global water challenges. I'm proud to be part
                  of the solution."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-primary/80 mb-8 max-w-2xl mx-auto">
            Join our community of changemakers and help us create a better world for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg">
              <Users className="mr-2 h-5 w-5" />
              Join as Volunteer
            </Button>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 text-lg bg-transparent"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Updated Ways Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-center text-gray-900 dark:text-white">
              Ways to Make a Difference
            </h2>
            <p className="text-xl mb-12 text-center text-gray-700 dark:text-gray-300">
              Whether you have time, skills, or resources to share, there's a perfect way for you to contribute to our
              mission.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {ways.map((way, index) => (
                <div key={index} className="border rounded-lg p-6">
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">{way.title}</h2>
                  <p className="text-gray-700 dark:text-gray-300">{way.description}</p>
                </div>
              ))}
            </div>

            <div className="border rounded-lg p-8 bg-gray-50 dark:bg-gray-800">
              <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800 dark:text-white">
                Contact Us to Get Started
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-center mb-6">
                Ready to make a difference? Reach out to us to learn more about how you can get involved.
              </p>
              <div className="text-center">
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors inline-block"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
