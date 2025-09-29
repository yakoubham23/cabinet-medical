import Image from "next/image"
import { Button } from "@/components/ui/button"
import { AlertCircle, Phone, Calendar, Clock, CheckCircle, Users } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AppointmentForm } from "@/components/forms/appointment-form"

export default function AppointmentPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navbar */}
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 z-0 opacity-50"></div>
        <div className="absolute inset-0 bg-[url('/modern-surgical-suite-operating-room-medical.jpg')] bg-cover bg-center opacity-10 z-0"></div>
        <div className="container px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="lg:w-1/2 text-left lg:pr-8">
              <div className="inline-block bg-primary/10 text-primary rounded-full px-4 py-1 text-sm font-medium mb-6">
                Easy Online Scheduling
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance text-foreground mb-6">Book Your Medical Appointment</h1>
              <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
                Schedule your visit with our experienced medical professionals in just a few clicks. We prioritize your health and comfort with convenient appointment options.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-medium">
                  Book Now
                </Button>
                <Button variant="outline" size="lg">
                  <Phone className="h-4 w-4 mr-2" />
                  Call for Urgent Appointments
                </Button>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <p className="text-sm font-medium">Instant Confirmation</p>
                </div>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium">Flexible Scheduling</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image 
                  src="/professional-medical-team-in-modern-clinic-algeria.jpg"
                  alt="Doctor consultation with patient"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <p className="text-white font-medium">Our medical professionals are ready to help you</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Form Section */}
      <section className="py-16 bg-gradient-to-b from-card to-card/50">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4">Schedule Your Appointment</h2>
            <p className="text-muted-foreground">Complete the form below and our team will confirm your appointment within 24 hours</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <AppointmentForm />
            </div>
            <div className="space-y-6">
              <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary" />
                  Available Time Slots
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
                    <div>
                      <p className="font-medium">Today</p>
                      <p className="text-sm text-muted-foreground">September 28, 2025</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">09:00</span>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">11:00</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
                    <div>
                      <p className="font-medium">Tomorrow</p>
                      <p className="text-sm text-muted-foreground">September 29, 2025</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">10:00</span>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">14:00</span>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">16:00</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-background rounded-lg border border-border">
                    <div>
                      <p className="font-medium">September 30</p>
                      <p className="text-sm text-muted-foreground">Wednesday</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">09:00</span>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">15:00</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">Select your preferred date and time in the appointment form to check availability.</p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-blue-600" />
                  Specialist Availability
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold text-blue-700">AB</span>
                    </div>
                    <div>
                      <p className="font-medium">Dr. Ahmed Benali</p>
                      <p className="text-sm text-muted-foreground">Orthopedist - Available Today</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold text-blue-700">FK</span>
                    </div>
                    <div>
                      <p className="font-medium">Dr. Fatima Khelifi</p>
                      <p className="text-sm text-muted-foreground">Pediatrician - Next Available: Tomorrow</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <span className="font-semibold text-blue-700">KM</span>
                    </div>
                    <div>
                      <p className="font-medium">Dr. Karim Messaoudi</p>
                      <p className="text-sm text-muted-foreground">General Surgeon - Next Available: Wed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructions Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">How Our Appointment Process Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We've simplified our appointment booking process to make it convenient and efficient for you
              </p>
            </div>
            
            <div className="relative">
              {/* Connecting line */}
              <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-1 bg-primary/20 -translate-x-1/2"></div>
              
              <div className="grid md:grid-cols-2 gap-12 md:gap-16">
                {/* Step 1 */}
                <div className="relative md:text-right md:pr-12">
                  <div className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 md:z-10 w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto md:mx-0 mb-4 md:mb-0 shadow-lg">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                  <div className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-border/50">
                    <h3 className="text-xl font-semibold text-foreground mb-3">Submit Your Request</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Fill out our appointment form with your personal details, preferred doctor, and available dates. We've made it simple and quick to complete in less than 2 minutes.
                    </p>
                    <div className="mt-4 inline-flex items-center text-primary font-medium">
                      <CheckCircle className="h-4 w-4 mr-1" /> Online form available 24/7
                    </div>
                  </div>
                </div>
                
                {/* Spacer for layout */}
                <div className="hidden md:block"></div>
                
                {/* Step 2 */}
                <div className="hidden md:block"></div>
                
                <div className="relative md:text-left md:pl-12">
                  <div className="md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 md:z-10 w-20 h-20 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center mx-auto md:mx-0 mb-4 md:mb-0 shadow-lg">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                  <div className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-border/50">
                    <h3 className="text-xl font-semibold text-foreground mb-3">Receive Confirmation</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Our administrative team will review your request and contact you within 24 hours to confirm your appointment. You'll receive an SMS and email with all the details.
                    </p>
                    <div className="mt-4 inline-flex items-center text-secondary font-medium">
                      <Clock className="h-4 w-4 mr-1" /> Quick response guaranteed
                    </div>
                  </div>
                </div>
                
                {/* Step 3 */}
                <div className="relative md:text-right md:pr-12">
                  <div className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2 md:z-10 w-20 h-20 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center mx-auto md:mx-0 mb-4 md:mb-0 shadow-lg">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                  <div className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-border/50">
                    <h3 className="text-xl font-semibold text-foreground mb-3">Visit Our Clinic</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      On your appointment day, arrive 15 minutes early with your ID and insurance information. Our reception team will guide you through the process for a smooth experience.
                    </p>
                    <div className="mt-4 inline-flex items-center text-accent font-medium">
                      <Users className="h-4 w-4 mr-1" /> Professional care awaits you
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Patients Trust Us</h2>
            <p className="text-muted-foreground text-lg">
              Join thousands of satisfied patients who've experienced our quality healthcare services
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-card p-6 rounded-xl shadow-md border border-border/50 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                {/* Rating stars */}
                <div className="flex gap-1 mr-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">2 weeks ago</p>
              </div>
              <blockquote className="text-foreground mb-4 italic">
                "The appointment booking process was seamless and efficient. I received confirmation within hours and the staff was incredibly professional during my visit."
              </blockquote>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                  <span className="text-primary font-medium">SM</span>
                </div>
                <div>
                  <p className="font-medium">Sara M.</p>
                  <p className="text-sm text-muted-foreground">Pediatrics Patient</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-card p-6 rounded-xl shadow-md border border-border/50 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                {/* Rating stars */}
                <div className="flex gap-1 mr-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">1 month ago</p>
              </div>
              <blockquote className="text-foreground mb-4 italic">
                "Dr. Benali was extremely thorough and took the time to explain everything clearly. The online booking made the entire process so convenient."
              </blockquote>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mr-3">
                  <span className="text-secondary font-medium">KL</span>
                </div>
                <div>
                  <p className="font-medium">Karim L.</p>
                  <p className="text-sm text-muted-foreground">Orthopedics Patient</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-card p-6 rounded-xl shadow-md border border-border/50 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                {/* Rating stars */}
                <div className="flex gap-1 mr-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">2 months ago</p>
              </div>
              <blockquote className="text-foreground mb-4 italic">
                "I was nervous about my surgery, but Dr. Messaoudi and his team were exceptional. The appointment system was efficient, and I received excellent care throughout."
              </blockquote>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mr-3">
                  <span className="text-accent font-medium">FB</span>
                </div>
                <div>
                  <p className="font-medium">Fatima B.</p>
                  <p className="text-sm text-muted-foreground">Surgery Patient</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Statistics */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">98%</p>
              <p className="text-sm text-muted-foreground mt-2">Patient Satisfaction</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">15k+</p>
              <p className="text-sm text-muted-foreground mt-2">Monthly Appointments</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">30+</p>
              <p className="text-sm text-muted-foreground mt-2">Specialized Doctors</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary">24/7</p>
              <p className="text-sm text-muted-foreground mt-2">Emergency Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="py-12 bg-gradient-to-r from-red-500 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="container px-4 relative z-10">
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-white">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <AlertCircle className="h-10 w-10 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Medical Emergency?</h3>
                <p className="text-white/90">For urgent medical situations, call our emergency line immediately</p>
              </div>
            </div>
            <Button size="lg" className="bg-white text-red-600 hover:bg-white/90 flex-shrink-0">
              <Phone className="h-5 w-5 mr-2" />
              Emergency: +213 987 654 321
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
