import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { 
  Phone, Mail, MapPin, Clock, AlertTriangle, Stethoscope, CalendarCheck, 
  HeartPulse, Building, Users, PanelRight, ArrowRight
} from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ContactForm } from "@/components/forms/contact-form"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('/professional-medical-team-in-modern-clinic-algeria.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        </div>
        
        {/* Abstract Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[20%] right-[10%] w-64 h-64 rounded-full bg-blue-500/20 blur-3xl"></div>
          <div className="absolute bottom-[10%] left-[5%] w-72 h-72 rounded-full bg-primary/20 blur-3xl"></div>
        </div>
        
        <div className="container px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-white">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
                We're available 24/7 for emergencies
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-6">Get in Touch With Our Healthcare Team</h1>
              <p className="text-lg opacity-90 max-w-xl leading-relaxed mb-8">
                We're dedicated to providing exceptional care and prompt responses to all your healthcare needs. Reach out to us through your preferred communication channel.
              </p>
              
              {/* Quick Contact Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white">
                  <a href="tel:+21321123456" className="flex items-center justify-center">
                    <Phone className="h-5 w-5 mr-2" />
                    Call Now
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white">
                  <a href="mailto:info@healthyfamilycare.dz" className="flex items-center justify-center">
                    <Mail className="h-5 w-5 mr-2" />
                    Email Us
                  </a>
                </Button>
              </div>
              
              {/* Contact Stats */}
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-3xl font-bold">15 min</p>
                  <p className="text-white/70 text-sm">Avg. Response Time</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">24/7</p>
                  <p className="text-white/70 text-sm">Emergency Support</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">98%</p>
                  <p className="text-white/70 text-sm">Patient Satisfaction</p>
                </div>
              </div>
            </div>
            
            {/* Hero Contact Card */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-500 rounded-2xl blur opacity-30"></div>
              <Card className="backdrop-blur-sm bg-white/90 border-white/20 shadow-xl relative">
                <CardHeader>
                  <CardTitle className="text-2xl">Quick Contact</CardTitle>
                  <CardDescription>Fill out this form for a prompt response</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label htmlFor="quickName" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        id="quickName"
                        placeholder="Your full name"
                        className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="quickEmail" className="block text-sm font-medium text-gray-700 mb-1">Email or Phone</label>
                      <input
                        type="text"
                        id="quickEmail" 
                        placeholder="How can we reach you?"
                        className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="quickMessage" className="block text-sm font-medium text-gray-700 mb-1">Brief Message</label>
                      <textarea
                        id="quickMessage"
                        placeholder="How can we help you?"
                        rows={3}
                        className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary hover:bg-primary/90">Send Message</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Department Contacts */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Department Specific Contacts</h2>
            <p className="text-muted-foreground">
              Reach out directly to the specific department for more specialized assistance and faster service
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Pediatrics */}
            <Card className="hover:shadow-lg transition-all border-t-4 border-t-blue-500">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                  <HeartPulse className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Pediatrics Department</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>+213 21 123 460</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>pediatrics@healthyfamilycare.dz</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Mon-Fri: 8:00 AM - 5:00 PM</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/doctors?specialty=pediatrics">
                    View Pediatric Doctors <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
            
            {/* Orthopedics */}
            <Card className="hover:shadow-lg transition-all border-t-4 border-t-emerald-500">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-2">
                  <Stethoscope className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Orthopedics Department</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>+213 21 123 461</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>orthopedics@healthyfamilycare.dz</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Mon-Fri: 9:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/doctors?specialty=orthopedics">
                    View Orthopedic Doctors <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
            
            {/* Surgery */}
            <Card className="hover:shadow-lg transition-all border-t-4 border-t-amber-500">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-2">
                  <PanelRight className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle className="text-xl">Surgery Department</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>+213 21 123 462</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>surgery@healthyfamilycare.dz</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Mon-Fri: 8:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/doctors?specialty=surgery">
                    View Surgical Team <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
            
            {/* Administration */}
            <Card className="hover:shadow-lg transition-all border-t-4 border-t-purple-500">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                  <Building className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Administration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>+213 21 123 463</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>admin@healthyfamilycare.dz</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Mon-Thu: 9:00 AM - 5:00 PM</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Administrative Inquiries <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
            
            {/* Appointments */}
            <Card className="hover:shadow-lg transition-all border-t-4 border-t-rose-500">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center mb-2">
                  <CalendarCheck className="h-6 w-6 text-rose-600" />
                </div>
                <CardTitle className="text-xl">Appointments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>+213 21 123 457</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>appointments@healthyfamilycare.dz</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Mon-Sat: 8:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/appointment">
                    Book an Appointment <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
            
            {/* HR & Careers */}
            <Card className="hover:shadow-lg transition-all border-t-4 border-t-teal-500">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-teal-600" />
                </div>
                <CardTitle className="text-xl">HR & Careers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>+213 21 123 464</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>careers@healthyfamilycare.dz</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Mon-Thu: 9:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Career Opportunities <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Contact Form Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto bg-card shadow-lg rounded-2xl overflow-hidden border border-border/50">
            <div className="grid lg:grid-cols-12 gap-0">
              {/* Contact Information Side */}
              <div className="lg:col-span-4 bg-primary text-primary-foreground p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('/professional-medical-team-in-modern-clinic-algeria.jpg')" }}></div>
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                  <p className="text-primary-foreground/90 mb-8">
                    Get in touch with our medical team and we'll be happy to assist you with any questions you may have.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-white/10 p-3 rounded-full">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Our Location</h3>
                        <p className="text-primary-foreground/80 text-sm">
                          123 Medical Center Boulevard
                          <br />
                          Hydra, Algiers 16035, Algeria
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="bg-white/10 p-3 rounded-full">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Call Us</h3>
                        <p className="text-primary-foreground/80 text-sm">
                          Main: +213 21 123 456
                          <br />
                          Appointments: +213 21 123 457
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="bg-white/10 p-3 rounded-full">
                        <Mail className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Email Us</h3>
                        <p className="text-primary-foreground/80 text-sm">
                          info@healthyfamilycare.dz
                          <br />
                          appointments@healthyfamilycare.dz
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="bg-white/10 p-3 rounded-full">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Opening Hours</h3>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between items-center">
                            <span>Monday - Friday</span>
                            <span>8:00 - 18:00</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Saturday</span>
                            <span>9:00 - 16:00</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span>Sunday</span>
                            <span>Emergency Only</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-white/20">
                    <h3 className="font-semibold mb-4">Connect With Us</h3>
                    <div className="flex gap-4">
                      <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 5.013 3.693 9.153 8.505 9.876V14.65H8.031v-2.629h2.474v-1.749c0-2.896 1.411-4.167 3.818-4.167 1.153 0 1.762.085 2.051.124v2.294h-1.642c-1.022 0-1.379.969-1.379 2.061v1.437h2.995l-.406 2.629h-2.588v7.247C18.235 21.236 22 17.062 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                      </a>
                      <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                        </svg>
                      </a>
                      <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 1.8c-2.67 0-2.987.01-4.04.06-.977.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.88-.344 1.857-.05 1.053-.06 1.37-.06 4.04 0 2.67.01 2.988.06 4.04.045.977.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.88.3 1.857.344 1.054.05 1.37.06 4.04.06 2.67 0 2.987-.01 4.04-.06.977-.045 1.504-.207 1.857-.344.467-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.88.344-1.857.05-1.053.06-1.37.06-4.04 0-2.67-.01-2.987-.06-4.04-.045-.977-.207-1.504-.344-1.857-.182-.467-.398-.8-.748-1.15-.35-.35-.683-.566-1.15-.748-.353-.137-.88-.3-1.857-.344-1.053-.05-1.37-.06-4.04-.06z" />
                        </svg>
                      </a>
                      <a href="https://wa.me/213123456789" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.56.355 3.037.998 4.356l-1.003 3.67 3.733-.984A9.977 9.977 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Contact Form Side */}
              <div className="lg:col-span-8 p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                <p className="text-foreground/80 mb-8 max-w-2xl">
                  Have questions about our services or need to schedule an appointment? Fill out the form below and our team will get back to you promptly.
                </p>
                
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map and Directions Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Find Our Location</h2>
            <p className="text-muted-foreground">
              Our state-of-the-art medical facility is conveniently located in the heart of Hydra, Algiers with ample parking and public transportation access
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Interactive Map */}
            <div className="rounded-xl overflow-hidden shadow-lg border border-border/50 bg-card h-[400px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12798.516641627663!2d3.0450028!3d36.7545813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb26d90716785%3A0xf4c0a73e4d4913ce!2sHydra%2C%20Alger!5e0!3m2!1sfr!2sdz!4v1696147632554!5m2!1sfr!2sdz" 
                width="100%" 
                height="100%" 
                title="Clinic Location Map"
                className="border-0"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            
            {/* Directions and Transportation Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-primary" />
                    Getting Here
                  </CardTitle>
                  <CardDescription>Multiple transportation options available for your convenience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">By Car</h3>
                    <p className="text-sm text-muted-foreground">
                      From Downtown Algiers, take Highway 1 South for 10 minutes. Turn right at Medical Plaza and our facility will be on the left with dedicated patient parking.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">By Public Transport</h3>
                    <p className="text-sm text-muted-foreground">
                      Bus lines 25, 27, and 32 stop directly in front of our facility. The Hydra Metro Station is a 5-minute walk away.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Parking</h3>
                    <p className="text-sm text-muted-foreground">
                      Free parking is available for all patients and visitors in our underground garage. Validation is provided at reception.
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <h3 className="font-semibold mb-2">Nearby Landmarks</h3>
                    <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                      <li>Hydra Shopping Center (200m)</li>
                      <li>Central Pharmacy (across the street)</li>
                      <li>Hydra Public Park (400m)</li>
                      <li>Hotel Continental (500m)</li>
                    </ul>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" asChild>
                    <a 
                      href="https://www.google.com/maps/dir//Hydra,+Alger/@36.7545813,3.0450028,15z" 
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>
                  </Button>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl">Virtual Tour</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted relative rounded-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image 
                        src="/modern-surgical-suite-operating-room-medical.jpg" 
                        alt="Clinic Virtual Tour Preview"
                        width={600}
                        height={338}
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Button variant="outline" className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30">
                          <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                          Watch Tour
                        </Button>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    Take a virtual tour of our state-of-the-art medical facility and see our modern equipment and comfortable patient areas.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Find quick answers to the most common questions about our contact methods and communication channels
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {/* FAQ Item 1 */}
              <div className="bg-card p-6 rounded-lg border border-border/50 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">What are your business hours?</h3>
                <p className="text-muted-foreground">
                  Our main reception is open Monday to Friday from 8:00 AM to 6:00 PM, and Saturday from 9:00 AM to 4:00 PM. 
                  Emergency services are available 24/7.
                </p>
              </div>
              
              {/* FAQ Item 2 */}
              <div className="bg-card p-6 rounded-lg border border-border/50 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">How quickly will you respond to my message?</h3>
                <p className="text-muted-foreground">
                  We typically respond to all inquiries within 24 hours during business days. For urgent matters, 
                  please call our main reception directly.
                </p>
              </div>
              
              {/* FAQ Item 3 */}
              <div className="bg-card p-6 rounded-lg border border-border/50 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">How do I schedule an appointment?</h3>
                <p className="text-muted-foreground">
                  You can schedule appointments by calling our appointments line at +213 21 123 457, sending an email to 
                  appointments@healthyfamilycare.dz, or using our online appointment form.
                </p>
              </div>
              
              {/* FAQ Item 4 */}
              <div className="bg-card p-6 rounded-lg border border-border/50 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">Is there parking available at your facility?</h3>
                <p className="text-muted-foreground">
                  Yes, we offer free parking for all patients and visitors in our underground garage. 
                  Validation is provided at the reception desk.
                </p>
              </div>
              
              {/* FAQ Item 5 */}
              <div className="bg-card p-6 rounded-lg border border-border/50 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">How do I reach the billing department?</h3>
                <p className="text-muted-foreground">
                  For billing inquiries, please contact our finance department at +213 21 123 465 or 
                  email billing@healthyfamilycare.dz with your patient ID and inquiry details.
                </p>
              </div>
              
              {/* FAQ Item 6 */}
              <div className="bg-card p-6 rounded-lg border border-border/50 shadow-sm">
                <h3 className="text-lg font-semibold mb-2">Can I request my medical records?</h3>
                <p className="text-muted-foreground">
                  Yes, you can request your medical records by contacting our records department at +213 21 123 466 
                  or submitting a written request through our contact form.
                </p>
              </div>
            </div>
            
            <div className="mt-10 text-center p-6 bg-muted/30 rounded-lg">
              <p className="text-foreground font-medium">
                Have a question that isn't answered here?
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                <Button className="bg-primary hover:bg-primary/90" asChild>
                  <a href="tel:+21321123456">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Us
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:info@healthyfamilycare.dz">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-rose-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-16 -right-16 w-40 h-40 bg-white/10 rounded-full"></div>
          <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-1/2 left-1/3 w-32 h-32 bg-white/10 rounded-full"></div>
        </div>
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-5 gap-8 items-center">
              <div className="md:col-span-3 space-y-6">
                <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-300 mr-2"></span>
                  <span className="text-sm font-medium">24/7 Emergency Response</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white">Medical Emergency?</h3>
                <p className="text-white/90 text-lg max-w-2xl">
                  Our emergency department is staffed 24/7 with experienced emergency physicians and nurses ready to provide immediate care for all critical situations.
                </p>
                <div className="space-y-4 pt-4 border-t border-white/20">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <p>Always call before coming in critical situations</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-full">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <p>Emergency entrance located on the east side of the building</p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-2 text-center md:text-right">
                <div className="inline-block bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 shadow-xl">
                  <a href="tel:+21321123458" className="block mb-4">
                    <Button
                      size="xl"
                      className="bg-white text-red-600 hover:bg-white/90 font-bold text-xl px-8 py-6 shadow-lg hover:scale-105 transition-transform w-full"
                    >
                      <Phone className="h-6 w-6 mr-3" />
                      +213 21 123 458
                    </Button>
                  </a>
                  <p className="text-white/90 text-sm font-medium">Available 24/7 for critical situations</p>
                  <div className="mt-4 pt-4 border-t border-white/20 flex justify-between">
                    <p className="text-sm opacity-80">Response Time:</p>
                    <p className="text-sm font-semibold">Under 5 minutes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
