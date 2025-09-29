"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Stethoscope,
  Baby,
  Scissors,
  Phone,
  Mail,
  MapPin,
  Clock,
  Users,
  Award,
  CheckCircle,
  Star,
  ArrowRight,
  Calendar,
  Shield,
} from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useState, useEffect } from "react"

export default function HealthyFamilyCarePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 ${isVisible ? "fade-in-up" : "opacity-0"}`}>
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  <Heart className="h-3 w-3 mr-1" />
                  Trusted Healthcare Since 2010
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-balance text-foreground leading-tight">
                  Your Family's Health,
                  <span className="text-primary"> Our Priority</span>
                </h1>
                <p className="text-lg text-foreground/80 leading-relaxed max-w-xl">
                  Experience comprehensive medical care with our team of expert specialists. From orthopedics to
                  pediatrics, we're here to keep your family healthy and happy.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="group bg-transparent">
                  <Phone className="h-4 w-4 mr-2" />
                  Emergency: +213 123 456 789
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-foreground">10,000+ Patients</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-medium text-foreground">15+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm font-medium text-foreground">4.9/5 Rating</span>
                </div>
              </div>
            </div>

            <div className={`relative ${isVisible ? "fade-in-right" : "opacity-0"}`}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl hover-lift">
                {/* Optimisation de l'image avec le composant Image de Next.js */}
                <Image
                  src="/professional-medical-team-in-modern-clinic-algeria.jpg"
                  alt="Medical professionals at Healthy Family Care"
                  width={600}
                  height={400}
                  priority
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">24/7 Care</p>
                    <p className="text-sm text-muted-foreground">Always Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section de prise de rendez-vous rapide */}
      <section id="quick-booking" className="py-12 bg-primary/5">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-foreground mb-6">Réservez un rendez-vous rapidement</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="service-select" className="text-sm font-medium block mb-2">Service</label>
                <select 
                  id="service-select" 
                  className="w-full rounded-md border border-input p-2"
                  aria-label="Sélectionner un service"
                >
                  <option>Consultation générale</option>
                  <option>Orthopédie</option>
                  <option>Pédiatrie</option>
                  <option>Chirurgie</option>
                </select>
              </div>
              <div>
                <label htmlFor="date-select" className="text-sm font-medium block mb-2">Date</label>
                <input 
                  id="date-select"
                  type="date" 
                  className="w-full rounded-md border border-input p-2" 
                />
              </div>
              <div className="flex items-end">
                <Button size="lg" className="w-full bg-primary">Vérifier les disponibilités</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-card/50">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-6 mb-16">
              <Badge variant="outline" className="w-fit mx-auto">
                About Our Clinic
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold text-card-foreground text-balance">
                Excellence in Healthcare for Every Family
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mx-auto">
                Founded with a mission to provide exceptional healthcare services to families across Algeria, Healthy
                Family Care combines cutting-edge medical technology with compassionate patient care.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center group hover-lift">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <Heart className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Compassionate Care</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Every patient receives personalized attention with empathy, understanding, and respect for their
                  unique needs.
                </p>
              </div>

              <div className="text-center group hover-lift">
                <div className="w-20 h-20 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/20 transition-colors">
                  <Stethoscope className="h-10 w-10 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Expert Medical Team</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Board-certified specialists with decades of combined experience in their respective fields.
                </p>
              </div>

              <div className="text-center group hover-lift">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
                  <Award className="h-10 w-10 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Modern Facilities</h3>
                <p className="text-foreground/80 leading-relaxed">
                  State-of-the-art equipment and comfortable, welcoming environment designed for optimal patient care.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                  <div className="text-sm text-foreground/70">Happy Patients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">15+</div>
                  <div className="text-sm text-foreground/70">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">24/7</div>
                  <div className="text-sm text-foreground/70">Emergency Care</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">98%</div>
                  <div className="text-sm text-foreground/70">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="w-fit mx-auto mb-4">
              Our Specialties
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Comprehensive Medical Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We offer specialized medical services across three key areas, ensuring comprehensive care for your entire
              family with the latest medical advances and techniques.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <Stethoscope className="h-12 w-12 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-2">Orthopedics</CardTitle>
                <Badge variant="secondary" className="w-fit mx-auto">
                  Bone & Joint Care
                </Badge>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="/orthopedic-medical-equipment-and-bone-care.jpg"
                    alt="Orthopedic care"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardDescription className="text-base leading-relaxed">
                  Comprehensive bone, joint, and muscle care including fracture treatment, joint replacement, sports
                  medicine, and rehabilitation services.
                </CardDescription>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Joint Replacement Surgery</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Sports Injury Treatment</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Fracture Care</span>
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 group">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-24 h-24 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/20 transition-all duration-300 group-hover:scale-110">
                  <Baby className="h-12 w-12 text-secondary" />
                </div>
                <CardTitle className="text-2xl mb-2">Pediatrics</CardTitle>
                <Badge variant="secondary" className="w-fit mx-auto">
                  Child Healthcare
                </Badge>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="/pediatric-care-children-medical-examination.jpg"
                    alt="Pediatric care"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardDescription className="text-base leading-relaxed">
                  Specialized healthcare for infants, children, and adolescents including preventive care, vaccinations,
                  developmental assessments, and treatment.
                </CardDescription>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span>Vaccination Programs</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span>Growth Monitoring</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-secondary" />
                    <span>Pediatric Emergency Care</span>
                  </div>
                </div>

                <Button className="w-full bg-secondary hover:bg-secondary/90 group">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-24 h-24 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-all duration-300 group-hover:scale-110">
                  <Scissors className="h-12 w-12 text-accent" />
                </div>
                <CardTitle className="text-2xl mb-2">General Surgery</CardTitle>
                <Badge variant="secondary" className="w-fit mx-auto">
                  Advanced Procedures
                </Badge>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="/modern-surgical-suite-operating-room-medical.jpg"
                    alt="General surgery"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardDescription className="text-base leading-relaxed">
                  Advanced surgical procedures including minimally invasive techniques, emergency surgery, laparoscopic
                  procedures, and comprehensive post-operative care.
                </CardDescription>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Minimally Invasive Surgery</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Emergency Operations</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Post-Operative Care</span>
                  </div>
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90 group">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="doctors" className="py-20 bg-card/50">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="w-fit mx-auto mb-4">
              Meet Our Team
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-card-foreground mb-6 text-balance">
              Expert Medical Professionals
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our experienced medical professionals are dedicated to providing the highest quality care for you and your
              family, combining expertise with compassionate patient service.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg">
              <CardContent className="pt-8">
                <div className="relative mb-6">
                  <img
                    src="/professional-orthopedic-doctor-algeria-medical.jpg"
                    alt="Dr. Ahmed Benali"
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-primary/20"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Dr. Ahmed Benali</h3>
                <Badge variant="outline" className="mb-4">
                  Orthopedic Specialist
                </Badge>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Board-certified orthopedic surgeon with 15+ years of experience in joint replacement, sports medicine,
                  and trauma surgery.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <Award className="h-3 w-3 text-primary" />
                    <span>Board Certified</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-primary" />
                    <span>15+ Years Experience</span>
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg">
              <CardContent className="pt-8">
                <div className="relative mb-6">
                  <img
                    src="/professional-pediatrician-doctor-algeria-medical.jpg"
                    alt="Dr. Fatima Khelifi"
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-secondary/20"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Dr. Fatima Khelifi</h3>
                <Badge variant="outline" className="mb-4">
                  Pediatrician
                </Badge>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Specialized pediatrician with 12+ years of experience in child healthcare, developmental pediatrics,
                  and adolescent medicine.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <Award className="h-3 w-3 text-secondary" />
                    <span>Pediatric Specialist</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-secondary" />
                    <span>12+ Years Experience</span>
                  </div>
                </div>
                <Button className="w-full bg-secondary hover:bg-secondary/90">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg">
              <CardContent className="pt-8">
                <div className="relative mb-6">
                  <img
                    src="/professional-surgeon-doctor-algeria-medical.jpg"
                    alt="Dr. Karim Messaoudi"
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-accent/20"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Dr. Karim Messaoudi</h3>
                <Badge variant="outline" className="mb-4">
                  General Surgeon
                </Badge>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Expert general surgeon with 18+ years of experience in minimally invasive surgery, emergency
                  procedures, and advanced surgical techniques.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <Award className="h-3 w-3 text-accent" />
                    <span>Surgery Expert</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-accent" />
                    <span>18+ Years Experience</span>
                  </div>
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        id="appointment"
        className="py-20 bg-gradient-to-r from-primary via-primary/95 to-secondary text-primary-foreground relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/5" />
        <div className="container px-4 text-center relative">
          <div className="max-w-4xl mx-auto space-y-8">
            <Badge variant="secondary" className="w-fit mx-auto bg-white/20 text-white border-white/30">
              Ready to Get Started?
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-balance">
              Take the First Step Towards Better Health
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90 leading-relaxed">
              Don't wait to prioritize your health. Our expert medical team is ready to provide you with the
              personalized care you deserve. Schedule your appointment today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 group">
                <Calendar className="h-5 w-5 mr-2" />
                Book Online Appointment
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent group"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Now: +213 123 456 789
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
              <div className="flex items-center justify-center gap-3">
                <Clock className="h-6 w-6 text-white/80" />
                <div className="text-left">
                  <p className="font-semibold">Quick Scheduling</p>
                  <p className="text-sm opacity-80">Same-day appointments available</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Shield className="h-6 w-6 text-white/80" />
                <div className="text-left">
                  <p className="font-semibold">Insurance Accepted</p>
                  <p className="text-sm opacity-80">Most major insurance plans</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Heart className="h-6 w-6 text-white/80" />
                <div className="text-left">
                  <p className="font-semibold">Compassionate Care</p>
                  <p className="text-sm opacity-80">Patient-centered approach</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <section id="testimonials" className="py-20 bg-card/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="w-fit mx-auto mb-4">
              Témoignages
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">Ce que nos patients disent</h2>
            <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
              Découvrez les expériences de nos patients et comment nos soins médicaux ont fait une différence dans leur vie.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Témoignage 1 */}
            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <Star 
                      key={i} 
                      className="h-5 w-5 text-yellow-500" 
                      fill="currentColor" 
                    />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 italic">"L'équipe médicale m'a fourni des soins exceptionnels. Je me suis senti écouté et respecté tout au long de mon traitement. Je recommande vivement cette clinique à tous ceux qui recherchent des soins de qualité."</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-200">
                    <Image 
                      src="/placeholder-user.jpg" 
                      alt="Ahmed K."
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Ahmed K.</p>
                    <p className="text-sm text-foreground/70">Patient en orthopédie</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Témoignage 2 */}
            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < 5 ? "text-yellow-500" : "text-gray-300"}`} 
                      fill={i < 5 ? "currentColor" : "none"} 
                    />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 italic">"J'ai amené mon fils pour une consultation pédiatrique et j'ai été impressionnée par l'attention et la gentillesse du Dr. Fatima. Elle a su mettre mon enfant à l'aise et a pris le temps de tout nous expliquer clairement."</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-200">
                    <Image 
                      src="/placeholder-user.jpg" 
                      alt="Samira B."
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Samira B.</p>
                    <p className="text-sm text-foreground/70">Parent d'un patient</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Témoignage 3 */}
            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < 4 ? "text-yellow-500" : "text-gray-300"}`} 
                      fill={i < 4 ? "currentColor" : "none"} 
                    />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 italic">"La procédure chirurgicale que j'ai subie s'est déroulée avec professionnalisme. Les installations sont modernes et j'ai été bien informé à chaque étape. La période de récupération a été plus facile que prévu grâce aux soins post-opératoires."</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-200">
                    <Image 
                      src="/placeholder-user.jpg" 
                      alt="Karim M."
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Karim M.</p>
                    <p className="text-sm text-foreground/70">Patient en chirurgie</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20">
        <div className="container px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="w-fit mx-auto mb-4">
              Get In Touch
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Contact Our Medical Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Have questions about our services or need to schedule an appointment? We're here to help and provide you
              with the information you need.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card className="p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2 text-lg">Visit Our Clinic</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      123 Medical Center Street
                      <br />
                      Algiers, Algeria 16000
                      <br />
                      <span className="text-sm">Easy parking available</span>
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="h-7 w-7 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2 text-lg">Call Us</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      General: +213 123 456 789
                      <br />
                      Emergency: +213 987 654 321
                      <br />
                      <span className="text-sm">Available 24/7 for emergencies</span>
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="h-7 w-7 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2 text-lg">Email Us</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      info@healthyfamilycare.dz
                      <br />
                      appointments@healthyfamilycare.dz
                      <br />
                      <span className="text-sm">We respond within 24 hours</span>
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2 text-lg">Office Hours</h3>
                    <div className="text-foreground/80 leading-relaxed space-y-1">
                      <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                      <p>Saturday: 9:00 AM - 4:00 PM</p>
                      <p>Sunday: Emergency only</p>
                    </div>
                  </div>
                </div>
              </Card>
              
              {/* Google Maps */}
              <Card className="p-0 overflow-hidden hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="h-[220px] w-full">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12798.516641627663!2d3.0450028!3d36.7545813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb26d90716785%3A0xf4c0a73e4d4913ce!2sHydra%2C%20Alger!5e0!3m2!1sfr!2sdz!4v1696147632554!5m2!1sfr!2sdz" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Emplacement de la clinique"
                  />
                </div>
              </Card>
            </div>

            <Card className="shadow-xl border-0">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                      Full Name *
                    </label>
                    <Input id="name" placeholder="Your full name" className="h-11" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-sm font-medium text-foreground mb-2 block">
                      Phone Number
                    </label>
                    <Input id="phone" placeholder="+213 xxx xxx xxx" className="h-11" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                    Email Address *
                  </label>
                  <Input id="email" type="email" placeholder="your@email.com" className="h-11" />
                </div>
                <div>
                  <label htmlFor="service" className="text-sm font-medium text-foreground mb-2 block">
                    Service Interested In
                  </label>
                  <select className="w-full h-11 px-3 py-2 border border-input bg-background rounded-md text-sm text-foreground">
                    <option value="">Select a service</option>
                    <option value="orthopedics">Orthopedics</option>
                    <option value="pediatrics">Pediatrics</option>
                    <option value="surgery">General Surgery</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium text-foreground mb-2 block">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Please describe how we can help you..."
                    rows={4}
                    className="resize-none"
                  />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 h-11 group">
                  <Mail className="h-4 w-4 mr-2" />
                  Send Message
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
