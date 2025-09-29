import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  Stethoscope, Baby, Scissors, Award, Clock, Users, Star, Calendar, Filter, Search,
  Brain, Heart, Lung, Eye, Thermometer, CheckCircle, BadgeCheck, MapPin, Languages, ThumbsUp,
  UserPlus, Phone
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Animation */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" className="opacity-[0.03]">
              <defs>
                <pattern id="medical-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M20 0C13.4 0 8 5.4 8 12c0 6.2 5 11.4 11.2 11.9V32h1.6v-8.1c6.2-.5 11.2-5.7 11.2-11.9 0-6.6-5.4-12-12-12zm0 22c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10z" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#medical-pattern)" />
            </svg>
          </div>
        </div>
        
        <div className="container px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-6 text-left order-2 lg:order-1">
              <div className="flex items-center space-x-2">
                <span className="h-1.5 w-16 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
                <span className="text-primary font-medium tracking-wider text-sm">OUR MEDICAL TEAM</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Meet Our <span className="text-primary">Expert Doctors</span> & Specialists
              </h1>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Our experienced medical professionals combine world-class expertise with compassionate care. With advanced training from leading institutions, our doctors are dedicated to your health and well-being.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-3 bg-primary/5 p-3 rounded-lg">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <BadgeCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Board Certified</h3>
                    <p className="text-sm text-muted-foreground">All doctors specialized</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 bg-secondary/5 p-3 rounded-lg">
                  <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Star className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Highly Rated</h3>
                    <p className="text-sm text-muted-foreground">4.9+ patient ratings</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 mr-4">
                  <Link href="#find-doctors">Find Your Doctor</Link>
                </Button>
                <Button size="lg" variant="outline">
                  <Link href="/appointment">Book Appointment</Link>
                </Button>
              </div>
            </div>
            
            {/* Hero Images - Animated Grid */}
            <div className="relative order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-4 md:space-y-6 translate-y-8 animate-float-slow">
                  <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-square">
                    <Image
                      src="/professional-orthopedic-doctor-algeria-medical.jpg"
                      alt="Orthopedic doctor examining x-ray"
                      width={300}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                    <Image
                      src="/professional-surgeon-doctor-algeria-medical.jpg"
                      alt="Surgeon preparing for operation"
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 md:space-y-6 animate-float">
                  <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                    <Image
                      src="/professional-medical-team-in-modern-clinic-algeria.jpg"
                      alt="Medical team consulting"
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-square">
                    <Image
                      src="/professional-pediatrician-doctor-algeria-medical.jpg"
                      alt="Pediatrician with child patient"
                      width={300}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating stats card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-xl p-4 animate-pulse-slow hidden lg:block">
                <div className="flex items-center space-x-2">
                  <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Our Team</p>
                    <p className="font-bold text-lg">30+ Specialists</p>
                  </div>
                </div>
              </div>
              
              {/* Floating review card */}
              <div className="absolute -top-6 -right-6 bg-white rounded-lg shadow-xl p-4 hidden lg:block">
                <div className="flex items-center space-x-2">
                  <ThumbsUp className="h-5 w-5 text-yellow-500" />
                  <div>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">5,000+ patient reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section id="find-doctors" className="py-16 bg-gradient-to-b from-white to-secondary/5">
        <div className="container px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border/40">
              <h2 className="text-2xl font-bold mb-6 text-center">Find Your Ideal Doctor</h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {/* Search by name */}
                <div className="relative">
                  <label htmlFor="doctor-search" className="block text-sm font-medium text-foreground/70 mb-2">Doctor Name</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input 
                      id="doctor-search"
                      type="text" 
                      placeholder="Search by name..." 
                      className="pl-10 pr-4 py-3 w-full rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>
                
                {/* Specialty select */}
                <div>
                  <label htmlFor="specialty-select" className="block text-sm font-medium text-foreground/70 mb-2">Specialty</label>
                  <div className="relative">
                    <select 
                      id="specialty-select"
                      className="appearance-none w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="">All Specialties</option>
                      <option value="orthopedics">Orthopedics</option>
                      <option value="pediatrics">Pediatrics</option>
                      <option value="surgery">Surgery</option>
                      <option value="cardiology">Cardiology</option>
                      <option value="neurology">Neurology</option>
                      <option value="dermatology">Dermatology</option>
                      <option value="ophthalmology">Ophthalmology</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Availability */}
                <div>
                  <label htmlFor="availability-select" className="block text-sm font-medium text-foreground/70 mb-2">Availability</label>
                  <div className="relative">
                    <select 
                      id="availability-select"
                      className="appearance-none w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="">Any Availability</option>
                      <option value="today">Available Today</option>
                      <option value="tomorrow">Available Tomorrow</option>
                      <option value="this-week">Available This Week</option>
                      <option value="next-week">Available Next Week</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {/* Language filter */}
                <div>
                  <label htmlFor="language-select" className="block text-sm font-medium text-foreground/70 mb-2">Language</label>
                  <div className="relative">
                    <select 
                      id="language-select"
                      className="appearance-none w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="">Any Language</option>
                      <option value="arabic">Arabic</option>
                      <option value="french">French</option>
                      <option value="english">English</option>
                      <option value="spanish">Spanish</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Gender preference */}
                <div>
                  <label htmlFor="gender-select" className="block text-sm font-medium text-foreground/70 mb-2">Gender</label>
                  <div className="relative">
                    <select 
                      id="gender-select"
                      className="appearance-none w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="">Any Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Experience level */}
                <div>
                  <label htmlFor="experience-select" className="block text-sm font-medium text-foreground/70 mb-2">Experience</label>
                  <div className="relative">
                    <select 
                      id="experience-select"
                      className="appearance-none w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="">Any Experience</option>
                      <option value="0-5">0-5 years</option>
                      <option value="5-10">5-10 years</option>
                      <option value="10-15">10-15 years</option>
                      <option value="15+">15+ years</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Quick filter pills */}
              <div className="flex flex-wrap gap-2 mb-6 items-center border-t border-border/50 pt-6">
                <span className="text-sm font-medium text-foreground/70">Quick filters:</span>
                <Button variant="outline" size="sm" className="bg-primary/10 border-primary/30 text-primary">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Orthopedics
                </Button>
                <Button variant="outline" size="sm">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Pediatrics
                </Button>
                <Button variant="outline" size="sm">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Surgery
                </Button>
                <Button variant="outline" size="sm">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Available Today
                </Button>
                <Button variant="outline" size="sm">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Top Rated
                </Button>
                <Button variant="outline" size="sm">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  English Speaking
                </Button>
              </div>
              
              {/* Action buttons */}
              <div className="flex flex-wrap gap-4 justify-center">
                <Button className="bg-primary hover:bg-primary/90">
                  <Search className="h-4 w-4 mr-2" />
                  Search Doctors
                </Button>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Medical Specialties Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Medical Specialties</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer comprehensive healthcare services across multiple specialties to address all your medical needs
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-medium text-base">General Practice</h3>
              <p className="text-xs text-muted-foreground mt-1">4 doctors</p>
            </div>
            
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Baby className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-medium text-base">Pediatrics</h3>
              <p className="text-xs text-muted-foreground mt-1">3 doctors</p>
            </div>
            
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scissors className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-medium text-base">Surgery</h3>
              <p className="text-xs text-muted-foreground mt-1">5 doctors</p>
            </div>
            
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-medium text-base">Cardiology</h3>
              <p className="text-xs text-muted-foreground mt-1">2 doctors</p>
            </div>
            
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-medium text-base">Neurology</h3>
              <p className="text-xs text-muted-foreground mt-1">3 doctors</p>
            </div>
            
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-medium text-base">Ophthalmology</h3>
              <p className="text-xs text-muted-foreground mt-1">2 doctors</p>
            </div>
            
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lung className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-medium text-base">Pulmonology</h3>
              <p className="text-xs text-muted-foreground mt-1">1 doctor</p>
            </div>
            
            <div className="bg-card hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50 hover:border-primary/30">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Thermometer className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-medium text-base">Internal Medicine</h3>
              <p className="text-xs text-muted-foreground mt-1">4 doctors</p>
            </div>
            
            <div className="col-span-2 sm:col-span-1 bg-gradient-to-r from-primary/10 to-secondary/10 hover:shadow-md transition-all rounded-xl p-6 text-center border border-border/50">
              <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">+6</span>
              </div>
              <h3 className="font-medium text-base">More Specialties</h3>
              <p className="text-xs text-muted-foreground mt-1">View all</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors Grid */}
      <section className="py-16">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <div className="text-left">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">Meet Our Medical Team</h2>
              <p className="text-lg text-foreground/80 max-w-2xl">
                Our highly qualified medical professionals bring years of expertise to your healthcare needs
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-primary/30">
                <Filter className="h-4 w-4 mr-2" /> 
                Filter View
              </Button>
              <Button className="bg-primary hover:bg-primary/90">
                View All Doctors
              </Button>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Dr. Ahmed Benali - Orthopedist */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-primary/10">
              <div className="relative">
                <div className="h-40 bg-gradient-to-r from-primary/20 to-primary/5 overflow-hidden">
                  <div className="absolute top-0 right-0 z-10 p-2">
                    <div className="bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium text-primary flex items-center">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" /> 
                      <span>4.9/5</span>
                    </div>
                  </div>
                </div>
                <div className="absolute left-4 top-20 w-24 h-24">
                  <div className="rounded-full overflow-hidden border-4 border-background shadow-lg h-full">
                    <Image
                      src="/professional-orthopedic-doctor-algeria-medical.jpg"
                      alt="Dr. Ahmed Benali"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-background">
                    <Stethoscope className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
              
              <CardContent className="pt-12 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Dr. Ahmed Benali</h3>
                    <p className="text-primary font-medium text-sm">Orthopedist</p>
                  </div>
                  <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-full text-xs font-medium">
                    Orthopedics
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="inline-flex items-center bg-secondary/5 rounded-md px-2 py-1 text-xs">
                    <Clock className="h-3 w-3 mr-1 text-secondary" />
                    15+ years
                  </span>
                  <span className="inline-flex items-center bg-secondary/5 rounded-md px-2 py-1 text-xs">
                    <MapPin className="h-3 w-3 mr-1 text-secondary" />
                    Algiers
                  </span>
                  <span className="inline-flex items-center bg-green-50 text-green-700 rounded-md px-2 py-1 text-xs">
                    <Calendar className="h-3 w-3 mr-1" />
                    Available today
                  </span>
                </div>
                
                <div className="flex items-center gap-1 mb-4">
                  <Languages className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Arabic, French, English</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  Expert in orthopedic surgery, joint replacement, and sports medicine. Dedicated to helping patients
                  regain mobility and live pain-free lives.
                </p>
                
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Link href="/doctors/ahmed-benali" className="flex items-center w-full justify-center">
                      View Profile
                    </Link>
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    <Link href="/appointment" className="flex items-center w-full justify-center">
                      Book Now
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Dr. Fatima Khelifi - Pediatrician */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-secondary/10">
              <div className="relative">
                <div className="h-40 bg-gradient-to-r from-secondary/20 to-secondary/5 overflow-hidden">
                  <div className="absolute top-0 right-0 z-10 p-2">
                    <div className="bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium text-secondary flex items-center">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" /> 
                      <span>5.0/5</span>
                    </div>
                  </div>
                </div>
                <div className="absolute left-4 top-20 w-24 h-24">
                  <div className="rounded-full overflow-hidden border-4 border-background shadow-lg h-full">
                    <Image
                      src="/professional-pediatrician-doctor-algeria-medical.jpg"
                      alt="Dr. Fatima Khelifi"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-secondary rounded-full flex items-center justify-center border-2 border-background">
                    <Baby className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
              
              <CardContent className="pt-12 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Dr. Fatima Khelifi</h3>
                    <p className="text-secondary font-medium text-sm">Pediatrician</p>
                  </div>
                  <span className="bg-secondary/10 text-secondary px-2.5 py-1 rounded-full text-xs font-medium">
                    Pediatrics
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="inline-flex items-center bg-primary/5 rounded-md px-2 py-1 text-xs">
                    <Clock className="h-3 w-3 mr-1 text-primary" />
                    12+ years
                  </span>
                  <span className="inline-flex items-center bg-primary/5 rounded-md px-2 py-1 text-xs">
                    <MapPin className="h-3 w-3 mr-1 text-primary" />
                    Algiers
                  </span>
                  <span className="inline-flex items-center bg-blue-50 text-blue-700 rounded-md px-2 py-1 text-xs">
                    <Calendar className="h-3 w-3 mr-1" />
                    Available tomorrow
                  </span>
                </div>
                
                <div className="flex items-center gap-1 mb-4">
                  <Languages className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Arabic, French</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  Specialized in comprehensive child healthcare, from newborn care to adolescent medicine. Passionate
                  about ensuring healthy development for every child.
                </p>
                
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Link href="/doctors/fatima-khelifi" className="flex items-center w-full justify-center">
                      View Profile
                    </Link>
                  </Button>
                  <Button size="sm" className="bg-secondary hover:bg-secondary/90">
                    <Link href="/appointment" className="flex items-center w-full justify-center">
                      Book Now
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Dr. Karim Messaoudi - General Surgeon */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-accent/10">
              <div className="relative">
                <div className="h-40 bg-gradient-to-r from-accent/20 to-accent/5 overflow-hidden">
                  <div className="absolute top-0 right-0 z-10 p-2">
                    <div className="bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium text-accent flex items-center">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" /> 
                      <span>4.8/5</span>
                    </div>
                  </div>
                </div>
                <div className="absolute left-4 top-20 w-24 h-24">
                  <div className="rounded-full overflow-hidden border-4 border-background shadow-lg h-full">
                    <Image
                      src="/professional-surgeon-doctor-algeria-medical.jpg"
                      alt="Dr. Karim Messaoudi"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-accent rounded-full flex items-center justify-center border-2 border-background">
                    <Scissors className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
              
              <CardContent className="pt-12 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Dr. Karim Messaoudi</h3>
                    <p className="text-accent font-medium text-sm">General Surgeon</p>
                  </div>
                  <span className="bg-accent/10 text-accent px-2.5 py-1 rounded-full text-xs font-medium">
                    Surgery
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="inline-flex items-center bg-primary/5 rounded-md px-2 py-1 text-xs">
                    <Clock className="h-3 w-3 mr-1 text-primary" />
                    18+ years
                  </span>
                  <span className="inline-flex items-center bg-primary/5 rounded-md px-2 py-1 text-xs">
                    <MapPin className="h-3 w-3 mr-1 text-primary" />
                    Algiers
                  </span>
                  <span className="inline-flex items-center bg-amber-50 text-amber-700 rounded-md px-2 py-1 text-xs">
                    <Calendar className="h-3 w-3 mr-1" />
                    Available this week
                  </span>
                </div>
                
                <div className="flex items-center gap-1 mb-4">
                  <Languages className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Arabic, French, English, Spanish</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  Expert in minimally invasive surgery, emergency procedures, and post-operative care. Committed to
                  providing safe and effective surgical solutions.
                </p>
                
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Link href="/doctors/karim-messaoudi" className="flex items-center w-full justify-center">
                      View Profile
                    </Link>
                  </Button>
                  <Button size="sm" className="bg-accent hover:bg-accent/90">
                    <Link href="/appointment" className="flex items-center w-full justify-center">
                      Book Now
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            {/* Dr. Amina Boudiaf - Cardiologist */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-primary/10">
              <div className="relative">
                <div className="h-40 bg-gradient-to-r from-primary/20 to-secondary/10 overflow-hidden">
                  <div className="absolute top-0 right-0 z-10 p-2">
                    <div className="bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium text-primary flex items-center">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" /> 
                      <span>4.7/5</span>
                    </div>
                  </div>
                </div>
                <div className="absolute left-4 top-20 w-24 h-24">
                  <div className="rounded-full overflow-hidden border-4 border-background shadow-lg h-full">
                    <Image
                      src="/placeholder-user.jpg"
                      alt="Dr. Amina Boudiaf"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-background">
                    <Heart className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
              
              <CardContent className="pt-12 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Dr. Amina Boudiaf</h3>
                    <p className="text-primary font-medium text-sm">Cardiologist</p>
                  </div>
                  <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-full text-xs font-medium">
                    Cardiology
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="inline-flex items-center bg-secondary/5 rounded-md px-2 py-1 text-xs">
                    <Clock className="h-3 w-3 mr-1 text-secondary" />
                    10+ years
                  </span>
                  <span className="inline-flex items-center bg-secondary/5 rounded-md px-2 py-1 text-xs">
                    <MapPin className="h-3 w-3 mr-1 text-secondary" />
                    Algiers
                  </span>
                  <span className="inline-flex items-center bg-green-50 text-green-700 rounded-md px-2 py-1 text-xs">
                    <Calendar className="h-3 w-3 mr-1" />
                    Available today
                  </span>
                </div>
                
                <div className="flex items-center gap-1 mb-4">
                  <Languages className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Arabic, French, English</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  Specialized in cardiac care, heart disease prevention, and advanced cardiac procedures. Committed to helping patients maintain optimal heart health.
                </p>
                
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Link href="/doctors/amina-boudiaf" className="flex items-center w-full justify-center">
                      View Profile
                    </Link>
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    <Link href="/appointment" className="flex items-center w-full justify-center">
                      Book Now
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <nav className="inline-flex gap-1" aria-label="Pagination">
              <Button variant="outline" size="icon" disabled className="h-9 w-9">
                <span className="sr-only">Previous page</span>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Button>
              <Button variant="default" size="icon" className="h-9 w-9 bg-primary">
                <span className="sr-only">Page 1</span>
                1
              </Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <span className="sr-only">Page 2</span>
                2
              </Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <span className="sr-only">Page 3</span>
                3
              </Button>
              <span className="h-9 px-2 flex items-center text-muted-foreground">...</span>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <span className="sr-only">Page 8</span>
                8
              </Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <span className="sr-only">Next page</span>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </nav>
          </div>
          
          <div className="text-center mt-4 text-sm text-muted-foreground">
            Showing 4 of 30 doctors
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Patients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from our patients who have received care from our exceptional doctors
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Testimonial 1 */}
            <Card className="relative overflow-visible">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16.036-.33.084-.51.144-.317.105-.51.25-.58.438-.073.19.004.39.233.592.61.519.985.995 1.126 1.43.14.435.143.883.007 1.346-.136.46-.396.816-.783 1.067-.387.25-.835.376-1.344.376-.507 0-.954-.12-1.333-.357-.38-.238-.666-.57-.864-.995-.19-.42-.3-.88-.325-1.37-.054-1.4.396-2.6 1.35-3.604.116-.12.233-.24.35-.36.726-.74 1.472-1.485 2.163-2.282.69-.797 1.153-1.58 1.39-2.344.237-.765.236-1.48-.002-2.142-.498-1.382-1.627-2.098-3.386-2.145-.034-.001-.054-.005-.054-.01 0-.006.02-.008.053-.008 1.55 0 2.633.433 3.255 1.3.62.867.93 2.07.93 3.61 0 1.03-.218 2.055-.656 3.07-.437 1.015-.994 1.894-1.67 2.636-.35.38-.752.838-1.205 1.375-.453.537-.82.973-1.1 1.308-.284.336-.493.656-.628.96-.134.305-.201.606-.201.905 0 .51.175.962.52 1.357.347.395.899.634 1.659.72.277.03.578.05.903.05 1.64 0 2.92-.493 3.832-1.474.913-.983 1.368-2.263 1.368-3.846 0-.316-.012-.62-.035-.906-.057-.902-.21-1.76-.457-2.58-.247-.82-.595-1.56-1.043-2.218-.448-.66-.995-1.219-1.642-1.673-.647-.454-1.395-.821-2.243-1.095-1.11-.36-2.2-.533-3.28-.533-1.079 0-2.13.163-3.152.486-2.287.728-4.064 2.124-5.333 4.192-.82 1.34-1.23 2.887-1.23 4.647 0 2.18.604 3.955 1.813 5.326 1.208 1.37 2.845 2.15 4.91 2.342.83.08 1.71.11 2.65.11 1.56 0 2.85-.423 3.86-1.27 1.007-.846 1.513-1.986 1.513-3.42 0-.316-.012-.626-.035-.93z" />
                </svg>
              </div>
              <CardContent className="pt-10 pb-6">
                <p className="italic text-muted-foreground mb-6">
                  "Dr. Benali is exceptionally skilled. After my knee surgery, his rehabilitation plan had me back on my feet in half the expected time. His expertise and patient-centered approach truly make a difference."
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-medium text-primary">MR</span>
                    </div>
                    <div>
                      <p className="font-medium">Mohamed R.</p>
                      <p className="text-xs text-muted-foreground">Orthopedics Patient</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Testimonial 2 */}
            <Card className="relative overflow-visible">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16.036-.33.084-.51.144-.317.105-.51.25-.58.438-.073.19.004.39.233.592.61.519.985.995 1.126 1.43.14.435.143.883.007 1.346-.136.46-.396.816-.783 1.067-.387.25-.835.376-1.344.376-.507 0-.954-.12-1.333-.357-.38-.238-.666-.57-.864-.995-.19-.42-.3-.88-.325-1.37-.054-1.4.396-2.6 1.35-3.604.116-.12.233-.24.35-.36.726-.74 1.472-1.485 2.163-2.282.69-.797 1.153-1.58 1.39-2.344.237-.765.236-1.48-.002-2.142-.498-1.382-1.627-2.098-3.386-2.145-.034-.001-.054-.005-.054-.01 0-.006.02-.008.053-.008 1.55 0 2.633.433 3.255 1.3.62.867.93 2.07.93 3.61 0 1.03-.218 2.055-.656 3.07-.437 1.015-.994 1.894-1.67 2.636-.35.38-.752.838-1.205 1.375-.453.537-.82.973-1.1 1.308-.284.336-.493.656-.628.96-.134.305-.201.606-.201.905 0 .51.175.962.52 1.357.347.395.899.634 1.659.72.277.03.578.05.903.05 1.64 0 2.92-.493 3.832-1.474.913-.983 1.368-2.263 1.368-3.846 0-.316-.012-.62-.035-.906-.057-.902-.21-1.76-.457-2.58-.247-.82-.595-1.56-1.043-2.218-.448-.66-.995-1.219-1.642-1.673-.647-.454-1.395-.821-2.243-1.095-1.11-.36-2.2-.533-3.28-.533-1.079 0-2.13.163-3.152.486-2.287.728-4.064 2.124-5.333 4.192-.82 1.34-1.23 2.887-1.23 4.647 0 2.18.604 3.955 1.813 5.326 1.208 1.37 2.845 2.15 4.91 2.342.83.08 1.71.11 2.65.11 1.56 0 2.85-.423 3.86-1.27 1.007-.846 1.513-1.986 1.513-3.42 0-.316-.012-.626-.035-.93z" />
                </svg>
              </div>
              <CardContent className="pt-10 pb-6">
                <p className="italic text-muted-foreground mb-6">
                  "Dr. Khelifi's way with children is remarkable. My daughter was nervous about her check-up, but Dr. Khelifi's warm approach completely changed her attitude. We won't see any other pediatrician now!"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                      <span className="font-medium text-secondary">LB</span>
                    </div>
                    <div>
                      <p className="font-medium">Leila B.</p>
                      <p className="text-xs text-muted-foreground">Parent of Patient</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Testimonial 3 */}
            <Card className="relative overflow-visible">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16.036-.33.084-.51.144-.317.105-.51.25-.58.438-.073.19.004.39.233.592.61.519.985.995 1.126 1.43.14.435.143.883.007 1.346-.136.46-.396.816-.783 1.067-.387.25-.835.376-1.344.376-.507 0-.954-.12-1.333-.357-.38-.238-.666-.57-.864-.995-.19-.42-.3-.88-.325-1.37-.054-1.4.396-2.6 1.35-3.604.116-.12.233-.24.35-.36.726-.74 1.472-1.485 2.163-2.282.69-.797 1.153-1.58 1.39-2.344.237-.765.236-1.48-.002-2.142-.498-1.382-1.627-2.098-3.386-2.145-.034-.001-.054-.005-.054-.01 0-.006.02-.008.053-.008 1.55 0 2.633.433 3.255 1.3.62.867.93 2.07.93 3.61 0 1.03-.218 2.055-.656 3.07-.437 1.015-.994 1.894-1.67 2.636-.35.38-.752.838-1.205 1.375-.453.537-.82.973-1.1 1.308-.284.336-.493.656-.628.96-.134.305-.201.606-.201.905 0 .51.175.962.52 1.357.347.395.899.634 1.659.72.277.03.578.05.903.05 1.64 0 2.92-.493 3.832-1.474.913-.983 1.368-2.263 1.368-3.846 0-.316-.012-.62-.035-.906-.057-.902-.21-1.76-.457-2.58-.247-.82-.595-1.56-1.043-2.218-.448-.66-.995-1.219-1.642-1.673-.647-.454-1.395-.821-2.243-1.095-1.11-.36-2.2-.533-3.28-.533-1.079 0-2.13.163-3.152.486-2.287.728-4.064 2.124-5.333 4.192-.82 1.34-1.23 2.887-1.23 4.647 0 2.18.604 3.955 1.813 5.326 1.208 1.37 2.845 2.15 4.91 2.342.83.08 1.71.11 2.65.11 1.56 0 2.85-.423 3.86-1.27 1.007-.846 1.513-1.986 1.513-3.42 0-.316-.012-.626-.035-.93z" />
                </svg>
              </div>
              <CardContent className="pt-10 pb-6">
                <p className="italic text-muted-foreground mb-6">
                  "Dr. Messaoudi's surgical expertise saved my life. His clear explanations before surgery calmed my fears, and his follow-up care was exceptional. I'm forever grateful for his skilled hands and compassionate care."
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <span className="font-medium text-accent">AT</span>
                    </div>
                    <div>
                      <p className="font-medium">Ahmed T.</p>
                      <p className="text-xs text-muted-foreground">Surgery Patient</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Join Our Team Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary-foreground/90 p-8 md:p-12">
            <div className="absolute right-0 top-0 -z-10">
              <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="opacity-20">
                <path fill="white" d="M37.9,-65.5C46.3,-55.7,48.5,-40,54.2,-27.1C60,-14.2,69.3,-4.1,70.1,6.6C70.8,17.3,63,28.5,53.3,36.8C43.7,45.1,32.2,50.5,20.6,54.8C8.9,59.1,-3,62.2,-17.1,62.4C-31.1,62.5,-47.4,59.8,-55.9,50.2C-64.4,40.7,-65.1,24.3,-64.2,9.8C-63.4,-4.7,-61.2,-17.4,-56.3,-29.6C-51.5,-41.7,-44,-53.4,-33.5,-62.1C-23,-70.7,-9.5,-76.3,2.7,-80.3C14.9,-84.2,29.5,-75.4,37.9,-65.5Z" transform="translate(100 120)" />
              </svg>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
              <div className="md:w-2/3">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-4">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Career Opportunities
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Join Our Medical Team</h2>
                <p className="text-white/90 text-lg mb-6 max-w-xl">
                  We're seeking qualified medical professionals who are passionate about providing exceptional care. Join our team and make a difference in patients' lives.
                </p>
                
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-md px-3 py-2 text-white">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-300" />
                    <span>Advanced Medical Facilities</span>
                  </div>
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-md px-3 py-2 text-white">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-300" />
                    <span>Professional Development</span>
                  </div>
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-md px-3 py-2 text-white">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-300" />
                    <span>Collaborative Environment</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                    View Open Positions
                  </Button>
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/20">
                    Learn More
                  </Button>
                </div>
              </div>
              
              <div className="hidden md:block md:w-1/3">
                <div className="relative aspect-square max-w-[300px] ml-auto">
                  <Image 
                    src="/professional-medical-team-in-modern-clinic-algeria.jpg" 
                    alt="Join our medical team" 
                    width={300} 
                    height={300} 
                    className="rounded-lg shadow-lg object-cover"
                  />
                  <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-lg shadow-lg flex items-center gap-2">
                    <div className="bg-primary/10 rounded-full p-2">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Join our team of</p>
                      <p className="font-bold text-primary">30+ specialists</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Trust Our Doctors Section */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/5">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Why Trust Our Doctors</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              Our medical team combines years of experience with the latest medical knowledge to provide exceptional
              care.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card hover:shadow-lg transition-all duration-300 rounded-xl p-6 text-center border border-border/30">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground text-lg mb-2">Board Certified</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                All our doctors are board-certified specialists with extensive training and qualifications from renowned medical institutions.
              </p>
              <div className="mt-4 pt-4 border-t border-border/30">
                <span className="text-primary text-sm font-medium">100% Certified Specialists</span>
              </div>
            </div>
            <div className="bg-card hover:shadow-lg transition-all duration-300 rounded-xl p-6 text-center border border-border/30">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-card-foreground text-lg mb-2">Patient-Centered Care</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                We prioritize building strong relationships with our patients and their families, ensuring personalized care for everyone.
              </p>
              <div className="mt-4 pt-4 border-t border-border/30">
                <span className="text-secondary text-sm font-medium">4.9/5 Patient Satisfaction</span>
              </div>
            </div>
            <div className="bg-card hover:shadow-lg transition-all duration-300 rounded-xl p-6 text-center border border-border/30">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="h-8 w-8 text-accent" />
              </div>
              <h3 className="font-semibold text-card-foreground text-lg mb-2">Continuous Learning</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Our team stays updated with the latest medical advances and treatment methods through regular training and research.
              </p>
              <div className="mt-4 pt-4 border-t border-border/30">
                <span className="text-accent text-sm font-medium">Regular Medical Conferences</span>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-foreground/70 mb-4">Join our growing community of satisfied patients</p>
            <div className="flex flex-wrap justify-center items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image 
                    src="/placeholder-user.jpg" 
                    alt="Patient" 
                    width={40} 
                    height={40} 
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="ml-2 bg-primary/10 text-primary font-medium px-3 py-1 rounded-full text-sm">
                +5,000 patients
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA Section */}
      <section id="appointment" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/modern-surgical-suite-operating-room-medical.jpg"
            alt="Modern medical facility"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/90"></div>
        </div>
        <div className="container px-4 text-center relative z-10">
          <div className="bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-2xl max-w-4xl mx-auto border border-white/20 shadow-lg">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">Your Health is Our Priority – Book Now</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-white/90">
              Don't wait to get the medical care you deserve. Schedule an appointment with one of our experienced doctors
              today and take the first step towards better health.
            </p>
            <div className="bg-white/10 p-4 rounded-lg mb-8 inline-block">
              <div className="flex items-center justify-center gap-6 text-white">
                <div className="flex flex-col items-center">
                  <Clock className="h-6 w-6 mb-2" />
                  <span className="text-sm">Same-day appointments</span>
                </div>
                <div className="h-10 w-px bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <Award className="h-6 w-6 mb-2" />
                  <span className="text-sm">Top specialists</span>
                </div>
                <div className="h-10 w-px bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <Stethoscope className="h-6 w-6 mb-2" />
                  <span className="text-sm">Modern facilities</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                <Link href="/appointment">Book Online Appointment</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
              >
                Call Now: +213 123 456 789
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Final CTA Section */}
      <section className="py-12 bg-gradient-to-b from-background to-muted/30">
        <div className="container px-4">
          <div className="rounded-2xl bg-gradient-to-r from-primary/90 to-primary shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-3/5 p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Need a Medical Consultation?
                </h2>
                <p className="text-white/90 mb-8 text-lg">
                  Book an appointment with our specialists today. We offer comprehensive care for you and your family.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                    <Link href="/appointment">Book Appointment</Link>
                  </Button>
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                    <Phone className="h-4 w-4 mr-2" />
                    Call for Emergency
                  </Button>
                </div>
              </div>
              <div className="hidden md:block md:w-2/5 relative">
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-primary/90 z-10"></div>
                <Image 
                  src="/emergency-surgery-team.jpg" 
                  alt="Emergency medical team"
                  width={500}
                  height={300}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
