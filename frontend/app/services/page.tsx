import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Heart, Stethoscope, Baby, Scissors, Shield, Calendar, Users, MapPin, Phone, Mail, ArrowRight, Check, Star, Clock, ChevronRight } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Image from "next/image"
import Link from "next/link"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navbar */}
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
        <div className="absolute inset-0 bg-[url('/medical-innovation-surgery.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="container px-4 relative">
          <div className="text-center space-y-6 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Shield className="h-4 w-4" />
              <span className="font-medium text-sm">Professional Medical Services</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance text-foreground">Comprehensive Healthcare Services</h1>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mx-auto">
              Expert medical care designed to meet all your family's health needs with compassion, 
              cutting-edge technology, and personalized treatment plans.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/appointment" className="flex items-center gap-2">
                  Book Appointment <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                <Link href="#main-services" className="flex items-center gap-2">
                  Explore Services <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-8 max-w-3xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-sm">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 mb-3 mx-auto">
                  <Stethoscope className="h-6 w-6 text-primary" />
                </div>
                <p className="font-medium">Specialized Care</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-sm">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-secondary/10 mb-3 mx-auto">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <p className="font-medium">Family Medicine</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-sm">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-accent/10 mb-3 mx-auto">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <p className="font-medium">Emergency Care</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section id="main-services" className="py-20">
        <div className="container px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-4">
              <Star className="h-4 w-4" />
              <span className="font-medium text-sm">Expert Medical Care</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">Our Main Specialties</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              Expert medical care across specialized areas, ensuring comprehensive treatment for your entire
              family with world-class expertise and personalized attention.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              <div className="relative h-56">
                <Image
                  src="/orthopedic-medical-equipment-and-bone-care.jpg"
                  alt="Orthopedic care"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 w-full p-4 text-white">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="h-5 w-5 text-primary" />
                    <span className="font-medium">Orthopedics</span>
                  </div>
                </div>
              </div>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto -mt-16 mb-4 group-hover:bg-primary/20 transition-colors border-4 border-white relative z-10 shadow-md">
                  <Stethoscope className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl">Orthopedics</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-base leading-relaxed text-foreground/80">
                  Comprehensive bone, joint, and muscle care including fracture treatment, joint replacement, sports
                  medicine, and rehabilitation services for optimal mobility and pain relief.
                </CardDescription>
                <ul className="text-sm text-foreground/70 space-y-3 text-left">
                  {["Joint replacement surgery", "Sports injury treatment", "Fracture care and healing", "Physical therapy and rehabilitation"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-2">
                <Button className="w-full bg-primary hover:bg-primary/90 shadow-sm group-hover:shadow-md">
                  <Link href="/appointment" className="flex items-center gap-2 justify-center w-full">
                    Book Consultation <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              <div className="relative h-56">
                <Image
                  src="/pediatric-care-children-medical-examination.jpg"
                  alt="Pediatric care"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 w-full p-4 text-white">
                  <div className="flex items-center gap-2">
                    <Baby className="h-5 w-5 text-secondary" />
                    <span className="font-medium">Pediatrics</span>
                  </div>
                </div>
              </div>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto -mt-16 mb-4 group-hover:bg-secondary/20 transition-colors border-4 border-white relative z-10 shadow-md">
                  <Baby className="h-10 w-10 text-secondary" />
                </div>
                <CardTitle className="text-2xl">Pediatrics</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-base leading-relaxed text-foreground/80">
                  Specialized healthcare for infants, children, and adolescents including preventive care, vaccinations,
                  developmental assessments, and treatment of childhood illnesses.
                </CardDescription>
                <ul className="text-sm text-foreground/70 space-y-3 text-left">
                  {["Well-child checkups", "Vaccination programs", "Growth and development monitoring", "Childhood illness treatment"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-2">
                <Button className="w-full bg-secondary hover:bg-secondary/90 shadow-sm group-hover:shadow-md">
                  <Link href="/appointment" className="flex items-center gap-2 justify-center w-full">
                    Book Consultation <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              <div className="relative h-56">
                <Image
                  src="/modern-surgical-suite-operating-room-medical.jpg"
                  alt="General surgery"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 w-full p-4 text-white">
                  <div className="flex items-center gap-2">
                    <Scissors className="h-5 w-5 text-accent" />
                    <span className="font-medium">General Surgery</span>
                  </div>
                </div>
              </div>
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto -mt-16 mb-4 group-hover:bg-accent/20 transition-colors border-4 border-white relative z-10 shadow-md">
                  <Scissors className="h-10 w-10 text-accent" />
                </div>
                <CardTitle className="text-2xl">General Surgery</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-base leading-relaxed text-foreground/80">
                  Advanced surgical procedures including minimally invasive techniques, emergency surgery, and
                  comprehensive post-operative care in our state-of-the-art surgical facilities.
                </CardDescription>
                <ul className="text-sm text-foreground/70 space-y-3 text-left">
                  {["Minimally invasive surgery", "Emergency surgical procedures", "Laparoscopic operations", "Post-operative care and monitoring"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-2">
                <Button className="w-full bg-accent hover:bg-accent/90 shadow-sm group-hover:shadow-md">
                  <Link href="/appointment" className="flex items-center gap-2 justify-center w-full">
                    Book Consultation <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
        <div className="container px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
              <Clock className="h-4 w-4" />
              <span className="font-medium text-sm">Comprehensive Healthcare</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Additional Services</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              Complete healthcare services to support your overall well-being and preventive care needs
              through all stages of life.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-primary/10 overflow-hidden">
              <div className="h-2 bg-primary"></div>
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-all">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">Preventive Care</h3>
                <p className="text-foreground/70">
                  Regular health screenings, preventive treatments, and wellness programs to maintain optimal health.
                </p>
                <div className="mt-4 pt-4 border-t border-border/30">
                  <Button variant="link" className="text-primary p-0 h-auto font-medium">
                    <Link href="/services/preventive-care" className="flex items-center gap-2">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-secondary/10 overflow-hidden">
              <div className="h-2 bg-secondary"></div>
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-all">
                  <Calendar className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors">Regular Check-ups</h3>
                <p className="text-foreground/70">
                  Comprehensive health assessments and routine examinations to detect and prevent health issues early.
                </p>
                <div className="mt-4 pt-4 border-t border-border/30">
                  <Button variant="link" className="text-secondary p-0 h-auto font-medium">
                    <Link href="/services/check-ups" className="flex items-center gap-2">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-accent/10 overflow-hidden">
              <div className="h-2 bg-accent"></div>
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-all">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">Medical Consultations</h3>
                <p className="text-foreground/70">
                  Expert medical advice, second opinions, and specialized consultations for complex health conditions.
                </p>
                <div className="mt-4 pt-4 border-t border-border/30">
                  <Button variant="link" className="text-accent p-0 h-auto font-medium">
                    <Link href="/services/consultations" className="flex items-center gap-2">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-16 bg-card rounded-xl p-6 border border-border/30 shadow-sm">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Extended Hours</p>
                  <p className="text-sm text-foreground/70">Mon-Sat: 8AM - 8PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-secondary/10 p-3 rounded-full">
                  <Shield className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="font-medium">Emergency Service</p>
                  <p className="text-sm text-foreground/70">24/7 Availability</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-medium">Online Consultations</p>
                  <p className="text-sm text-foreground/70">Book a virtual visit</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
                <Star className="h-4 w-4" />
                <span className="font-medium text-sm">Why Choose Us</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Why Choose Healthy Family Care?</h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                We are committed to providing exceptional healthcare services that prioritize your family's well-being through personalized care, advanced technology, and a compassionate approach.
              </p>
              
              <div className="space-y-5 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Experienced Medical Team</h3>
                    <p className="text-foreground/70">
                      Our doctors have an average of 15+ years of experience and are certified specialists in their fields.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Modern Medical Equipment</h3>
                    <p className="text-foreground/70">
                      We use the latest medical technology for accurate diagnosis and effective treatment plans.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Patient-Centered Approach</h3>
                    <p className="text-foreground/70">
                      We prioritize your comfort, privacy, and individual healthcare needs in every interaction.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="/about" className="flex items-center gap-2">
                    Learn More About Us <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden shadow-md h-56 relative">
                    <Image 
                      src="/medical-research-papers.jpg"
                      alt="Medical research"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-md h-40 relative">
                    <Image 
                      src="/happy-patient-recovery.jpg"
                      alt="Patient recovery"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-10">
                  <div className="rounded-lg overflow-hidden shadow-md h-40 relative">
                    <Image 
                      src="/medical-conference-presentation.png"
                      alt="Medical conference"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-md h-56 relative">
                    <Image 
                      src="/child-development-research.jpg"
                      alt="Child development"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg border border-border/30 w-48">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Top Rated</p>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-3 w-3 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-foreground/70">Trusted by over 5,000 families in Algiers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-secondary/5">
        <div className="container px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Mail className="h-4 w-4" />
              <span className="font-medium text-sm">Get In Touch</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Contact Our Medical Center</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              Get in touch with us for appointments, inquiries, or any questions about our services.
              We're here to help you with all your healthcare needs.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-background rounded-xl overflow-hidden shadow-md border border-border/30">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102239.97799678445!2d3.0425716!3d36.7752841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb26977ea659f%3A0x27ff9c867d3826ac!2sAlgiers%2C%20Algeria!5e0!3m2!1sen!2sus!4v1719497323446!5m2!1sen!2sus"
                  width="100%"
                  height="300"
                  className="w-full border-0"
                  allowFullScreen={true}
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Healthy Family Care Clinic Location in Algiers"
                ></iframe>
                
                <div className="p-6 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Our Address</h3>
                      <p className="text-foreground/70">
                        123 Medical Center Street
                        <br />
                        Algiers, Algeria 16000
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Phone Numbers</h3>
                      <p className="text-foreground/70 mb-1">
                        Reception: +213 123 456 789
                      </p>
                      <p className="text-secondary font-medium">
                        Emergency: +213 987 654 321
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email Addresses</h3>
                      <p className="text-foreground/70">
                        General inquiries: info@healthyfamilycare.dz
                        <br />
                        Appointments: appointments@healthyfamilycare.dz
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="border border-border/30 shadow-md overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border/30">
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription className="text-foreground/70">
                  We'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-foreground/80">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-foreground/80">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Enter your email address"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground/80">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Enter message subject"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    placeholder="Enter your message here..."
                  ></textarea>
                </div>
                
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/90 z-0"></div>
        <div className="absolute inset-0 bg-[url('/family-health-education-workshop.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-white/20 shadow-xl">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full">
                <Calendar className="h-4 w-4" />
                <span className="font-medium text-sm">Schedule Today</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">Take Care of Your Health Today</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto text-white/90">
                Don't wait for tomorrow to prioritize your health. Schedule an appointment with our expert medical team and
                take the first step towards a healthier, happier life for you and your family.
              </p>
              
              <div className="flex flex-wrap gap-6 justify-center items-center mb-8">
                <div className="bg-white/10 rounded-lg p-3 px-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-white font-medium">Expert Doctors</span>
                </div>
                <div className="bg-white/10 rounded-lg p-3 px-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-white font-medium">Modern Facilities</span>
                </div>
                <div className="bg-white/10 rounded-lg p-3 px-5 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-white font-medium">Personalized Care</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                  <Link href="/appointment" className="flex items-center gap-2">
                    Schedule Appointment <Calendar className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    Contact Us <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
