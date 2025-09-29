"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { ChevronDown, ChevronUp, Search, MessageSquare, Phone, Mail, HelpCircle, ArrowRight, Clock } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Image from "next/image"

export default function FAQPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: "How can I book an appointment?",
      answer:
        "You can book an appointment through our online booking system by clicking the 'Book Appointment' button on any page, or by calling us directly at +213 123 456 789. Our staff will help you schedule a convenient time with the appropriate specialist.",
    },
    {
      question: "Do you accept emergency cases?",
      answer:
        "Yes, we handle emergency cases 24/7. For urgent medical situations, please call our emergency line at +213 987 654 321 or visit our clinic immediately. Our emergency team is always ready to provide immediate care.",
    },
    {
      question: "What are the clinic opening hours?",
      answer:
        "Our clinic is open Monday to Friday from 8:00 AM to 6:00 PM, and Saturday from 9:00 AM to 4:00 PM. We are closed on Sundays except for emergency cases. Holiday hours may vary, so please call ahead.",
    },
    {
      question: "Is online consultation available?",
      answer:
        "Yes, we offer online consultations for certain medical conditions and follow-up appointments. Please contact us to determine if your case is suitable for telemedicine. Online consultations can be scheduled through our appointment system.",
    },
    {
      question: "What insurance plans do you accept?",
      answer:
        "We accept most major insurance plans in Algeria including CNAS, CASNOS, and private insurance providers. Please bring your insurance card to your appointment and contact us beforehand to verify coverage for specific services.",
    },
    {
      question: "Do you provide laboratory services?",
      answer:
        "Yes, we have an on-site laboratory that provides a wide range of diagnostic tests including blood work, urine analysis, and other routine tests. Results are typically available within 24-48 hours depending on the test type.",
    },
    {
      question: "Can I get my medical records?",
      answer:
        "Absolutely. You can request copies of your medical records by visiting our reception desk with a valid ID, or by calling us. We maintain secure digital records and can provide them in physical or electronic format as per your preference.",
    },
    {
      question: "Do you offer vaccination services?",
      answer:
        "Yes, our pediatrics department provides comprehensive vaccination services for children following the national immunization schedule. We also offer adult vaccinations including flu shots and travel vaccines. Please schedule an appointment with our pediatrician.",
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-primary/90"></div>
        <div className="absolute inset-0 bg-[url('/medical-research-papers.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-radial from-transparent to-primary/90"></div>
        <div className="container px-4 relative z-10">
          <div className="text-center text-white max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <HelpCircle className="h-4 w-4" />
              <span className="font-medium text-sm">Find Your Answers</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">Frequently Asked Questions</h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed text-white/90">
              Find answers to common questions about our services, appointments, and medical care.
              Can't find what you're looking for? Contact us directly.
            </p>
            
            <div className="mt-8 max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search for answers..." 
                  className="pl-10 pr-4 py-3 w-full rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <Button className="absolute right-1.5 top-1/2 transform -translate-y-1/2 bg-white text-primary hover:bg-white/90">
                  Search
                </Button>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-white/80" />
                  <span>Opening Hours: 8AM - 6PM</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-white/80" />
                  <span>Emergency: +213 987 654 321</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-12 bg-secondary/5">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Clock className="h-6 w-6 text-primary" />, title: "Appointments" },
              { icon: <MessageSquare className="h-6 w-6 text-secondary" />, title: "Services" },
              { icon: <Mail className="h-6 w-6 text-accent" />, title: "Insurance" },
              { icon: <Phone className="h-6 w-6 text-primary" />, title: "Contact" }
            ].map((category, i) => (
              <button 
                key={i} 
                className="bg-card hover:bg-muted/50 p-4 rounded-lg border border-border/30 text-center flex flex-col items-center gap-3 shadow-sm hover:shadow transition-all"
              >
                <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center">
                  {category.icon}
                </div>
                <span className="font-medium">{category.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 mb-8">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                <MessageSquare className="h-4 w-4" />
                <span className="font-medium text-sm">Helpful Answers</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Common Questions</h2>
              <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
                Here are answers to the most frequently asked questions about our clinic and services. 
                If you need more assistance, don't hesitate to contact us.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card 
                  key={index} 
                  className={`overflow-hidden transition-all duration-300 border-border/40 ${
                    openFAQ === index ? 'shadow-md border-primary/20' : 'hover:border-primary/10'
                  }`}
                >
                  <CardHeader
                    className="cursor-pointer hover:bg-muted/30 transition-colors"
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg text-left flex items-center gap-3">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          openFAQ === index ? 'bg-primary/10 text-primary' : 'bg-muted text-foreground/70'
                        }`}>
                          <span className="text-sm font-medium">{index + 1}</span>
                        </div>
                        {faq.question}
                      </CardTitle>
                      {openFAQ === index ? (
                        <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-foreground/60 flex-shrink-0" />
                      )}
                    </div>
                  </CardHeader>
                  {openFAQ === index && (
                    <CardContent className="pt-0 pb-6 animate-in slide-in-from-top-2 duration-200">
                      <div className="pl-11">
                        <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
                        {index === 1 && (
                          <div className="mt-4 bg-secondary/5 p-4 rounded-lg border border-secondary/10">
                            <p className="text-sm font-medium text-secondary">Emergency Contact</p>
                            <p className="text-sm text-foreground/70">For urgent cases, call: +213 987 654 321</p>
                          </div>
                        )}
                        {index === 2 && (
                          <div className="mt-4 bg-primary/5 p-4 rounded-lg border border-primary/10">
                            <p className="text-sm font-medium text-primary">Opening Hours</p>
                            <div className="grid grid-cols-2 gap-2 text-sm text-foreground/70 mt-1">
                              <p>Monday - Friday:</p><p>8:00 AM - 6:00 PM</p>
                              <p>Saturday:</p><p>9:00 AM - 4:00 PM</p>
                              <p>Sunday:</p><p>Closed (Emergency Only)</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Questions */}
      <section className="pb-16">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Other Helpful Resources</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Insurance Coverage",
                  description: "Learn more about the insurance plans we accept and coverage details.",
                  link: "/insurance",
                  icon: <Shield className="h-6 w-6 text-primary" />
                },
                {
                  title: "Medical Services",
                  description: "Explore the comprehensive medical services available at our clinic.",
                  link: "/services",
                  icon: <Stethoscope className="h-6 w-6 text-secondary" />
                },
                {
                  title: "Meet Our Doctors",
                  description: "Get to know our team of experienced medical professionals.",
                  link: "/doctors",
                  icon: <Users className="h-6 w-6 text-accent" />
                }
              ].map((resource, i) => (
                <Card key={i} className="hover:shadow-md transition-all hover:-translate-y-1 border-border/30">
                  <CardContent className="pt-6">
                    <div className="mb-4 w-12 h-12 rounded-full bg-card flex items-center justify-center shadow-sm">
                      {resource.icon}
                    </div>
                    <h4 className="font-semibold text-lg mb-2">{resource.title}</h4>
                    <p className="text-sm text-foreground/70 mb-4">{resource.description}</p>
                    <Link href={resource.link} className="text-primary hover:text-primary/80 text-sm font-medium inline-flex items-center gap-1">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/child-development-research.jpg')] opacity-10 mix-blend-overlay bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-pattern-grid opacity-10"></div>
        
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 shadow-lg">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full mb-6">
                <MessageSquare className="h-4 w-4" />
                <span className="font-medium text-sm">Need More Help?</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto text-white/90">
                Our friendly staff is here to help. Contact us directly or schedule an appointment to speak with one of our
                medical professionals. We're committed to providing the answers you need.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-left">
                  <Phone className="h-6 w-6 mb-3 text-white/90" />
                  <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                  <p className="text-white/80 mb-3">Speak directly with our staff for immediate assistance</p>
                  <p className="text-lg font-medium">+213 123 456 789</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-left">
                  <Mail className="h-6 w-6 mb-3 text-white/90" />
                  <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                  <p className="text-white/80 mb-3">Send your questions and we'll respond promptly</p>
                  <p className="text-lg font-medium">info@healthyfamilycare.dz</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 shadow-md">
                  <Link href="/appointment" className="flex items-center gap-2">
                    Book an Appointment <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    Contact Us <MessageSquare className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
