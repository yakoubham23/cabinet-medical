import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Heart, Stethoscope, Shield, Users, Star, ArrowRight, Calendar, Clock, Award, MapPin, Phone, Mail, CheckCheck, ChevronRight } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navbar */}
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
        <div className="absolute inset-0 bg-pattern-grid opacity-5"></div>
        <div className="container px-4 relative">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-2">
              <Star className="h-4 w-4" />
              <span className="font-medium text-sm">Est. 2010</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-balance text-foreground">About Healthy Family Care</h1>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mx-auto">
              Dedicated to providing exceptional healthcare services to families across Algeria with compassion,
              expertise, and state-of-the-art medical facilities for over 15 years.
            </p>
          </div>
          
          <div className="mt-12 rounded-2xl overflow-hidden shadow-xl relative">
            <div className="relative h-[500px] w-full">
              <Image
                src="/professional-medical-team-in-modern-clinic-algeria.jpg"
                alt="Healthy Family Care clinic team and facilities"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-0 w-full p-8 text-white">
                <div className="max-w-3xl mx-auto">
                  <h2 className="text-3xl font-bold mb-4">Excellence in Healthcare Since 2010</h2>
                  <p className="text-lg mb-6">Serving the community with dedication and professional medical care</p>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      <span>5,000+ Patients</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      <span>Top-rated Medical Center</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
                      <Stethoscope className="h-5 w-5" />
                      <span>Board-certified Specialists</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="bg-card p-8 rounded-xl shadow-md border border-border/30 relative">
                <div className="absolute top-0 left-10 transform -translate-y-1/2">
                  <div className="bg-primary text-white h-12 w-12 rounded-full flex items-center justify-center shadow-lg">
                    <Star className="h-6 w-6" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4 pt-4">Our Mission</h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  To provide comprehensive, compassionate healthcare services that improve the quality of life for
                  families throughout Algeria. We are committed to delivering personalized medical care with the highest
                  standards of excellence and integrity.
                </p>
                <div className="mt-6 space-y-3">
                  {["Patient-centered approach", "Evidence-based medicine", "Accessible healthcare for all"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-foreground/70">
                      <CheckCheck className="h-5 w-5 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-card p-8 rounded-xl shadow-md border border-border/30 relative">
                <div className="absolute top-0 left-10 transform -translate-y-1/2">
                  <div className="bg-secondary text-white h-12 w-12 rounded-full flex items-center justify-center shadow-lg">
                    <Heart className="h-6 w-6" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4 pt-4">Our Vision</h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  To be the leading healthcare provider in Algeria, recognized for our innovative treatments,
                  exceptional patient care, and commitment to advancing medical excellence in our community.
                </p>
                <div className="mt-6 space-y-3">
                  {["Innovation in healthcare delivery", "Community health education", "Medical excellence and research"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-foreground/70">
                      <CheckCheck className="h-5 w-5 text-secondary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="rounded-lg overflow-hidden shadow-md h-64 relative">
                    <Image 
                      src="/medical-conference-presentation.png"
                      alt="Medical team conference"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="rounded-lg bg-primary/10 p-6 text-center">
                    <h3 className="font-semibold text-primary mb-1">15+ Years</h3>
                    <p className="text-sm text-foreground/80">Serving Algerian families</p>
                  </div>
                </div>
                
                <div className="space-y-6 pt-10">
                  <div className="rounded-lg bg-secondary/10 p-6 text-center">
                    <h3 className="font-semibold text-secondary mb-1">20+ Specialists</h3>
                    <p className="text-sm text-foreground/80">Board-certified doctors</p>
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-md h-64 relative">
                    <Image 
                      src="/happy-patient-recovery.jpg"
                      alt="Patient care"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-5 -right-5 bg-white p-4 rounded-lg shadow-xl border border-border/30 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="bg-accent/10 h-10 w-10 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">96% Patient</p>
                    <p className="text-foreground/70">Satisfaction Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="container px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Heart className="h-4 w-4" />
              <span className="font-medium text-sm">What We Stand For</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              These fundamental principles guide everything we do and shape our commitment to exceptional healthcare
              for all of our patients.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-primary/10 overflow-hidden">
              <div className="h-2 bg-primary"></div>
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Trust</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Building lasting relationships through transparency, reliability, and honest communication with every
                  patient at every visit.
                </p>
              </CardContent>
              <CardFooter className="bg-background/50 border-t border-border/10 p-4 flex justify-center">
                <div className="bg-primary/5 px-3 py-1 rounded-full">
                  <span className="text-xs text-primary font-medium">Patient Confidentiality</span>
                </div>
              </CardFooter>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-secondary/10 overflow-hidden">
              <div className="h-2 bg-secondary"></div>
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/20 transition-colors">
                  <Heart className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Compassion</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Providing empathetic, patient-centered care that treats each individual with dignity, respect, 
                  and understanding of their unique circumstances.
                </p>
              </CardContent>
              <CardFooter className="bg-background/50 border-t border-border/10 p-4 flex justify-center">
                <div className="bg-secondary/5 px-3 py-1 rounded-full">
                  <span className="text-xs text-secondary font-medium">Empathetic Care</span>
                </div>
              </CardFooter>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-accent/10 overflow-hidden">
              <div className="h-2 bg-accent"></div>
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
                  <Stethoscope className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Excellence</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Maintaining the highest medical standards through continuous education, evidence-based practices,
                  and commitment to quality improvement.
                </p>
              </CardContent>
              <CardFooter className="bg-background/50 border-t border-border/10 p-4 flex justify-center">
                <div className="bg-accent/5 px-3 py-1 rounded-full">
                  <span className="text-xs text-accent font-medium">Continuous Improvement</span>
                </div>
              </CardFooter>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-primary/10 overflow-hidden">
              <div className="h-2 bg-primary"></div>
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Accessibility</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Ensuring quality healthcare is accessible to all families in our community, regardless of their
                  background, location, or circumstances.
                </p>
              </CardContent>
              <CardFooter className="bg-background/50 border-t border-border/10 p-4 flex justify-center">
                <div className="bg-primary/5 px-3 py-1 rounded-full">
                  <span className="text-xs text-primary font-medium">Healthcare For All</span>
                </div>
              </CardFooter>
            </Card>
          </div>
          
          <div className="mt-16 text-center">
            <Button variant="outline" className="group" size="lg">
              <Link href="/services" className="flex items-center gap-2">
                Discover Our Services <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* History/Introduction Section */}
      <section className="py-20 overflow-hidden">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="rounded-xl overflow-hidden shadow-xl relative">
                <Image
                  src="/emergency-surgery-team.jpg"
                  alt="Healthy Family Care medical team in action"
                  width={600}
                  height={500}
                  className="object-cover w-full h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-lg border border-border/30 w-40 hidden md:block">
                <div className="text-center">
                  <p className="font-bold text-4xl text-primary">2010</p>
                  <p className="text-foreground/70 text-sm">Year Founded</p>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-white p-5 rounded-xl shadow-lg border border-border/30 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-xl">30+</p>
                    <p className="text-foreground/70 text-xs">Medical Staff</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
                  <Clock className="h-4 w-4" />
                  <span className="font-medium text-sm">Our Journey</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Our Story</h2>
                
                <div className="space-y-6">
                  <div className="relative pl-10 border-l-2 border-primary/30 pb-10">
                    <div className="absolute -left-4 top-0">
                      <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-white font-bold">1</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Humble Beginnings</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Founded in 2010, Healthy Family Care began as a small clinic with a big vision: to transform healthcare
                      delivery in Algeria by providing quality, accessible care to families in our community.
                    </p>
                  </div>
                  
                  <div className="relative pl-10 border-l-2 border-secondary/30 pb-10">
                    <div className="absolute -left-4 top-0">
                      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-white font-bold">2</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Growth and Expansion</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      Over the years, we have grown into a comprehensive medical center, expanding our
                      services to include specialized care in orthopedics, pediatrics, and general surgery, while investing
                      in cutting-edge medical technology.
                    </p>
                  </div>
                  
                  <div className="relative pl-10 border-l-2 border-accent/30">
                    <div className="absolute -left-4 top-0">
                      <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center">
                        <span className="text-white font-bold">3</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Today's Excellence</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      What sets us apart is our holistic approach to healthcare - we don't just treat conditions, we care for
                      people. Our multidisciplinary team ensures every patient receives personalized,
                      comprehensive care that addresses their unique needs.
                    </p>
                  </div>
                </div>
              </div>
              
              <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white">
                <Link href="/doctors" className="flex items-center gap-2">
                  Meet Our Expert Team <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Team Introduction Section */}
      <section className="py-20 bg-gradient-to-b from-card/50 to-background">
        <div className="container px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-4">
              <Users className="h-4 w-4" />
              <span className="font-medium text-sm">Expert Medical Staff</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Meet Our Expert Team</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              Our dedicated medical professionals bring years of experience and specialized expertise to provide
              exceptional care for you and your family at every step of your health journey.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-primary/10">
              <div className="h-48 relative overflow-hidden">
                <Image
                  src="/professional-orthopedic-doctor-algeria-medical.jpg"
                  alt="Dr. Ahmed Benali"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                    Orthopedics
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <CardHeader className="text-center pb-0">
                <div className="relative -mt-16 mb-3">
                  <div className="w-28 h-28 rounded-full mx-auto border-4 border-white overflow-hidden shadow-lg">
                    <Image
                      src="/professional-orthopedic-doctor-algeria-medical.jpg"
                      alt="Dr. Ahmed Benali"
                      width={112}
                      height={112}
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">Dr. Ahmed Benali</h3>
                <p className="text-primary font-semibold mb-1">Chief Orthopedic Specialist</p>
                
                <div className="flex items-center justify-center gap-4 text-foreground/70 text-sm">
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    <span>15+ years</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Stethoscope className="h-4 w-4" />
                    <span>Orthopedic Surgery</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="text-center">
                <p className="text-sm text-foreground/80 mb-6">
                  Dr. Benali brings over 15 years of experience in orthopedic surgery and sports medicine. He completed
                  his residency at Algiers University Hospital and specializes in joint replacement and minimally
                  invasive surgical techniques.
                </p>
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  <span className="bg-primary/5 px-3 py-1 rounded-full text-xs text-primary font-medium">
                    Joint Replacement
                  </span>
                  <span className="bg-primary/5 px-3 py-1 rounded-full text-xs text-primary font-medium">
                    Sports Medicine
                  </span>
                  <span className="bg-primary/5 px-3 py-1 rounded-full text-xs text-primary font-medium">
                    Minimally Invasive Surgery
                  </span>
                </div>
              </CardContent>
              
              <CardFooter className="pt-0 justify-center">
                <Button className="bg-primary hover:bg-primary/90 shadow-sm w-full">
                  <Link href="/appointment" className="flex items-center justify-center gap-2 w-full">
                    Schedule Consultation <Calendar className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-secondary/10">
              <div className="h-48 relative overflow-hidden">
                <Image
                  src="/professional-pediatrician-doctor-algeria-medical.jpg"
                  alt="Dr. Fatima Khelifi"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-secondary text-white px-3 py-1 rounded-full text-xs font-medium">
                    Pediatrics
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <CardHeader className="text-center pb-0">
                <div className="relative -mt-16 mb-3">
                  <div className="w-28 h-28 rounded-full mx-auto border-4 border-white overflow-hidden shadow-lg">
                    <Image
                      src="/professional-pediatrician-doctor-algeria-medical.jpg"
                      alt="Dr. Fatima Khelifi"
                      width={112}
                      height={112}
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">Dr. Fatima Khelifi</h3>
                <p className="text-secondary font-semibold mb-1">Senior Pediatrician</p>
                
                <div className="flex items-center justify-center gap-4 text-foreground/70 text-sm">
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    <span>12+ years</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Stethoscope className="h-4 w-4" />
                    <span>Child Healthcare</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="text-center">
                <p className="text-sm text-foreground/80 mb-6">
                  With 12+ years of experience in pediatric care, Dr. Khelifi is passionate about child health and
                  development. She holds certifications in pediatric emergency medicine and has a special interest in
                  preventive care and childhood nutrition.
                </p>
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  <span className="bg-secondary/5 px-3 py-1 rounded-full text-xs text-secondary font-medium">
                    Child Development
                  </span>
                  <span className="bg-secondary/5 px-3 py-1 rounded-full text-xs text-secondary font-medium">
                    Pediatric Emergency
                  </span>
                  <span className="bg-secondary/5 px-3 py-1 rounded-full text-xs text-secondary font-medium">
                    Nutrition
                  </span>
                </div>
              </CardContent>
              
              <CardFooter className="pt-0 justify-center">
                <Button className="bg-secondary hover:bg-secondary/90 shadow-sm w-full">
                  <Link href="/appointment" className="flex items-center justify-center gap-2 w-full">
                    Schedule Consultation <Calendar className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-accent/10">
              <div className="h-48 relative overflow-hidden">
                <Image
                  src="/professional-surgeon-doctor-algeria-medical.jpg"
                  alt="Dr. Karim Messaoudi"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                    General Surgery
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <CardHeader className="text-center pb-0">
                <div className="relative -mt-16 mb-3">
                  <div className="w-28 h-28 rounded-full mx-auto border-4 border-white overflow-hidden shadow-lg">
                    <Image
                      src="/professional-surgeon-doctor-algeria-medical.jpg"
                      alt="Dr. Karim Messaoudi"
                      width={112}
                      height={112}
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">Dr. Karim Messaoudi</h3>
                <p className="text-accent font-semibold mb-1">Lead General Surgeon</p>
                
                <div className="flex items-center justify-center gap-4 text-foreground/70 text-sm">
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    <span>18+ years</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Stethoscope className="h-4 w-4" />
                    <span>Advanced Surgery</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="text-center">
                <p className="text-sm text-foreground/80 mb-6">
                  Dr. Messaoudi is an expert in minimally invasive surgery with 18+ years of experience. He trained in
                  advanced laparoscopic techniques in France and specializes in emergency surgery and complex abdominal
                  procedures.
                </p>
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  <span className="bg-accent/5 px-3 py-1 rounded-full text-xs text-accent font-medium">
                    Laparoscopic Surgery
                  </span>
                  <span className="bg-accent/5 px-3 py-1 rounded-full text-xs text-accent font-medium">
                    Emergency Surgery
                  </span>
                  <span className="bg-accent/5 px-3 py-1 rounded-full text-xs text-accent font-medium">
                    Abdominal Procedures
                  </span>
                </div>
              </CardContent>
              
              <CardFooter className="pt-0 justify-center">
                <Button className="bg-accent hover:bg-accent/90 shadow-sm w-full">
                  <Link href="/appointment" className="flex items-center justify-center gap-2 w-full">
                    Schedule Consultation <Calendar className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
          
          <div className="flex justify-center mt-12">
            <Button variant="outline" size="lg" className="group">
              <Link href="/doctors" className="flex items-center gap-2">
                View All Doctors <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 bg-card/30">
        <div className="container px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
              <MapPin className="h-4 w-4" />
              <span className="font-medium text-sm">Modern Facilities</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our State-of-the-Art Facility</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              We've invested in the latest medical technology and created a comfortable, healing environment for all our patients.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-xl overflow-hidden shadow-md group relative">
              <div className="h-64 relative overflow-hidden">
                <Image
                  src="/modern-surgical-suite-operating-room-medical.jpg"
                  alt="Modern surgical suite"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-xl">Surgical Suites</h3>
                  <p className="text-white/80 text-sm">Advanced operating rooms with state-of-the-art equipment</p>
                </div>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden shadow-md group relative">
              <div className="h-64 relative overflow-hidden">
                <Image
                  src="/child-vaccination-program.jpg"
                  alt="Pediatric care center"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-xl">Pediatric Center</h3>
                  <p className="text-white/80 text-sm">Child-friendly environment for our youngest patients</p>
                </div>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden shadow-md group relative">
              <div className="h-64 relative overflow-hidden">
                <Image
                  src="/surgical-training-program.jpg"
                  alt="Advanced diagnostics"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-xl">Diagnostic Center</h3>
                  <p className="text-white/80 text-sm">Comprehensive diagnostic imaging and laboratory services</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border/30">
              <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Strategic Location</h3>
              <p className="text-sm text-foreground/70">Conveniently located in central Algiers</p>
            </div>
            
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border/30">
              <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Extended Hours</h3>
              <p className="text-sm text-foreground/70">Open 8AM-8PM Monday-Saturday</p>
            </div>
            
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border/30">
              <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Phone className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">24/7 Emergency</h3>
              <p className="text-sm text-foreground/70">Emergency services available around the clock</p>
            </div>
            
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border/30">
              <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Online Support</h3>
              <p className="text-sm text-foreground/70">Digital consultation and support services</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/family-health-education-workshop.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-pattern-dots opacity-20"></div>
        
        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-white/20 shadow-xl">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full mb-4">
                <Calendar className="h-4 w-4" />
                <span className="font-medium text-sm">Your Health Matters</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Book an Appointment Today</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto text-white/90">
                Experience the difference that personalized, expert medical care can make. Our team is ready to provide you
                and your family with the exceptional healthcare you deserve.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <div className="bg-white/10 rounded-lg p-6 text-left max-w-sm">
                  <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Shield className="h-5 w-5" /> Our Promise to You
                  </h3>
                  <ul className="space-y-2">
                    {["Expert medical care", "Compassionate approach", "Modern facilities", "Affordable pricing"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCheck className="h-4 w-4 text-white/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 shadow-md">
                  <Link href="/appointment" className="flex items-center gap-2">
                    Schedule Online <Calendar className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                >
                  <Link href="tel:+213123456789" className="flex items-center gap-2">
                    Call: +213 123 456 789 <Phone className="h-4 w-4" />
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
