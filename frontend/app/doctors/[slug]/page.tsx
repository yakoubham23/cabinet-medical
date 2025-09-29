import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Stethoscope,
  Baby,
  Scissors,
  Award,
  Clock,
  Phone,
  Mail,
  Calendar,
  MapPin,
  GraduationCap,
  Star,
  CheckCircle,
  Heart,
  FileText,
  Briefcase,
  Languages,
  Users,
  ChevronRight,
  ChevronLeft,
  ThumbsUp,
  Share2,
  Bookmark,
  AlertCircle,
  BookOpen,
  MessageSquare,
  CreditCard,
  Banknote,
  Building,
  Medal,
  ExternalLink,
  Certificate
} from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"

// Doctor data - in a real app, this would come from a database
const doctorsData = {
  "ahmed-benali": {
    id: "ahmed-benali",
    name: "Dr. Ahmed Benali",
    specialty: "Orthopedist",
    yearsExperience: "15+ years",
    image: "/professional-orthopedic-doctor-algeria-medical.jpg",
    icon: Stethoscope,
    color: "primary",
    rating: 4.9,
    reviews: 127,
    languages: ["Arabic", "French", "English"],
    location: "Algiers Medical Center, Algiers",
    availability: "Available today",
    phone: "+213 555 123 456",
    email: "ahmed.benali@example.com",
    diplomas: ["MD - University of Algiers", "Orthopedic Surgery Residency", "Sports Medicine Fellowship"],
    bio: "Dr. Ahmed Benali is a highly experienced orthopedic surgeon with over 15 years of practice. He specializes in joint replacement, sports medicine, and minimally invasive surgical techniques. Dr. Benali is committed to helping patients regain mobility and return to their active lifestyles through personalized treatment plans.",
    specializations: [
      "Joint Replacement Surgery",
      "Sports Medicine",
      "Minimally Invasive Surgery",
      "Trauma & Fracture Care",
      "Spine & Neck Conditions",
      "Pediatric Orthopedics"
    ],
    services: [
      {
        name: "Joint Replacement Surgery",
        description: "Complete replacement of damaged joints with prosthetic implants to restore function and reduce pain.",
        duration: "2-3 hours",
        price: "80,000 DZD"
      },
      {
        name: "Sports Injury Treatment",
        description: "Specialized care for athletes with focus on rapid recovery and performance restoration.",
        duration: "45-60 min",
        price: "12,000 DZD"
      },
      {
        name: "Arthroscopic Surgery",
        description: "Minimally invasive procedure to diagnose and treat joint conditions with small incisions.",
        duration: "1-2 hours",
        price: "45,000 DZD"
      },
      {
        name: "Fracture Care",
        description: "Treatment of broken bones including casting, splinting, and surgical repair when needed.",
        duration: "30-90 min",
        price: "15,000 DZD"
      },
      {
        name: "Spine Surgery",
        description: "Advanced procedures to address spinal problems including herniated discs and stenosis.",
        duration: "3-5 hours",
        price: "95,000 DZD"
      },
      {
        name: "Physical Therapy Consultation",
        description: "Evaluation and treatment planning for musculoskeletal rehabilitation needs.",
        duration: "45 min",
        price: "8,000 DZD"
      },
    ],
    workingHours: {
      "Monday": "9:00 AM - 5:00 PM",
      "Tuesday": "9:00 AM - 5:00 PM",
      "Wednesday": "9:00 AM - 5:00 PM",
      "Thursday": "9:00 AM - 5:00 PM",
      "Friday": "9:00 AM - 3:00 PM",
      "Saturday": "10:00 AM - 2:00 PM",
      "Sunday": "Closed"
    },
    insurance: [
      "CNAS",
      "CASNOS",
      "Military Health Insurance",
      "Sonatrach Health Coverage",
      "International Health Insurance",
      "Diplomatic Insurance Plans"
    ],
    experience: [
      {
        position: "Head of Orthopedic Surgery",
        institution: "Algiers Medical Center",
        location: "Algiers",
        startYear: "2018",
        endYear: "Present",
        description: "Leading the orthopedic department and performing advanced surgical procedures while mentoring junior surgeons."
      },
      {
        position: "Senior Orthopedic Surgeon",
        institution: "University Hospital of Algiers",
        location: "Algiers",
        startYear: "2012",
        endYear: "2018",
        description: "Specialized in joint replacement surgeries and sports medicine cases, pioneering minimally invasive techniques."
      },
      {
        position: "Orthopedic Specialist",
        institution: "Central Military Hospital",
        location: "Algiers",
        startYear: "2008",
        endYear: "2012",
        description: "Treated military personnel with combat-related injuries and developed rehabilitation protocols."
      }
    ],
    education: [
      {
        degree: "Fellowship in Sports Medicine",
        institution: "International Orthopedic Institute",
        location: "Paris, France",
        year: "2008",
        honors: "Distinguished Graduate"
      },
      {
        degree: "Residency in Orthopedic Surgery",
        institution: "University Hospital of Algiers",
        location: "Algiers, Algeria",
        year: "2007"
      },
      { 
        degree: "Doctor of Medicine", 
        institution: "University of Algiers Faculty of Medicine",
        location: "Algiers, Algeria",
        year: "2004",
        honors: "Graduated with Honors"
      }
    ],
    training: [
      {
        course: "Advanced Spinal Surgery Techniques",
        provider: "European Spine Society",
        year: "2019",
        description: "Certification in latest minimally invasive spine surgery procedures"
      },
      {
        course: "Joint Replacement Masterclass",
        provider: "International Society of Arthroplasty",
        year: "2016",
        description: "Advanced training in total knee and hip replacement techniques"
      },
      {
        course: "Sports Trauma Management",
        provider: "FIFA Medical Centre of Excellence",
        year: "2014",
        description: "Specialized training in treating professional athletes"
      }
    ],
    publications: [
      {
        title: "Outcomes of Minimally Invasive Knee Replacement in North African Populations",
        journal: "Journal of Orthopedic Research",
        year: "2021",
        link: "#"
      },
      {
        title: "Comparative Study of Traditional vs. Accelerated Recovery Protocols After Joint Surgery",
        journal: "International Orthopedics",
        year: "2019",
        link: "#"
      },
      {
        title: "Sports-Related Injuries in Professional Footballers: A 5-Year Algerian Study",
        journal: "Sports Medicine Journal",
        year: "2017",
        link: "#"
      }
    ],
    certifications: [
      {
        title: "Board Certification in Orthopedic Surgery",
        issuer: "Algerian Board of Orthopedic Surgeons",
        year: "2009"
      },
      {
        title: "Fellowship of the International Society of Arthroscopy",
        issuer: "ISAKOS",
        year: "2014"
      },
      {
        title: "Advanced Trauma Life Support Certification",
        issuer: "International Trauma Association",
        year: "2016"
      }
    ],
    workExperience: [
      {
        position: "Head of Orthopedic Surgery",
        institution: "Algiers Medical Center",
        period: "2018 - Present"
      },
      {
        position: "Orthopedic Surgeon",
        institution: "National Sports Medicine Institute",
        period: "2012 - 2018"
      },
      {
        position: "Resident Physician",
        institution: "Central Hospital of Algiers",
        period: "2004 - 2009"
      }
    ],
    fees: {
      initialConsultation: "5,000 DZD",
      followUp: "3,500 DZD",
      procedures: "Varies by treatment"
    },
    insurances: [
      "National Health Insurance",
      "CNAS",
      "CASNOS",
      "International Health Plans"
    ],
    awards: [
      {
        title: "Excellence in Medical Practice",
        issuer: "Algerian Medical Association",
        year: "2022"
      },
      {
        title: "Outstanding Contribution to Sports Medicine",
        issuer: "National Olympic Committee",
        year: "2019"
      }
    ],
    publications: [
      {
        title: "Advances in Minimally Invasive Joint Replacement Techniques",
        journal: "Algerian Journal of Orthopedic Surgery",
        year: "2020"
      },
      {
        title: "Long-term Outcomes of ACL Reconstruction in Athletes",
        journal: "International Journal of Sports Medicine",
        year: "2018"
      }
    ],
    patientReviews: [
      {
        name: "Mohamed R.",
        role: "Orthopedics Patient",
        comment: "Dr. Benali is exceptionally skilled. After my knee surgery, his rehabilitation plan had me back on my feet in half the expected time. His expertise and patient-centered approach truly make a difference.",
        rating: 5,
        date: "August 2023",
        avatar: "/placeholder-user.jpg"
      },
      {
        name: "Samira K.",
        role: "Sports Injury Patient",
        comment: "I was referred to Dr. Benali after a serious sports injury. His diagnosis was precise, and his treatment plan was comprehensive. Six months later, I'm back to playing at full strength.",
        rating: 5,
        date: "March 2023",
        avatar: "/placeholder-user.jpg"
      },
      {
        name: "Leila M.",
        role: "Spine Surgery Patient",
        comment: "Having spine surgery was a scary prospect, but Dr. Benali's confident manner and clear explanations put me at ease. The surgery was successful, and his team provided excellent care.",
        rating: 4,
        date: "November 2022",
        avatar: "/placeholder-user.jpg"
      }
    ],
    portfolio: [
      {
        title: "Complex Hip Replacement Surgery",
        description: "Successfully performed over 200 hip replacement surgeries with 98% success rate",
        image: "/orthopedic-medical-equipment-and-bone-care.jpg",
      },
      {
        title: "Sports Medicine Research",
        description: "Published 15 research papers on sports injury prevention and treatment",
        image: "/medical-research-papers.jpg",
      },
      {
        title: "International Conference Speaker",
        description: "Keynote speaker at 5 international orthopedic conferences in 2023",
        image: "/medical-conference-presentation.png",
      },
      {
        title: "Patient Success Stories",
        description: "Helped over 1000 patients return to active lifestyles post-surgery",
        image: "/happy-patient-recovery.jpg",
      },
    ],
  },
  "fatima-khelifi": {
    id: "fatima-khelifi",
    name: "Dr. Fatima Khelifi",
    specialty: "Pediatrician",
    yearsExperience: "12+ years",
    image: "/professional-pediatrician-doctor-algeria-medical.jpg",
    icon: Baby,
    color: "secondary",
    rating: 5.0,
    reviews: 156,
    languages: ["Arabic", "French"],
    location: "Children's Wellness Center, Algiers",
    availability: "Available tomorrow",
    diplomas: ["MD - University of Constantine", "Pediatrics Residency", "Child Development Certification"],
    bio: "Dr. Fatima Khelifi is a dedicated pediatrician with 12 years of experience in comprehensive child healthcare. She specializes in newborn care, childhood development, and adolescent medicine. Dr. Khelifi is passionate about creating a comfortable environment for children and supporting families through every stage of their child's growth.",
    services: [
      "Newborn Care & Check-ups",
      "Childhood Vaccinations",
      "Growth & Development Monitoring",
      "Adolescent Medicine",
      "Pediatric Emergency Care",
      "Family Health Counseling",
    ],
    portfolio: [
      {
        title: "Newborn Care Excellence",
        description: "Provided care for over 800 newborns with specialized attention to early development",
        image: "/pediatric-care-children-medical-examination.jpg",
      },
      {
        title: "Vaccination Program Leadership",
        description: "Led community vaccination programs reaching 2000+ children annually",
        image: "/child-vaccination-program.jpg",
      },
      {
        title: "Child Development Research",
        description: "Conducted research on early childhood development published in 8 medical journals",
        image: "/child-development-research.jpg",
      },
      {
        title: "Family Health Education",
        description: "Organized 50+ family health workshops on child nutrition and development",
        image: "/family-health-education-workshop.jpg",
      },
    ],
    workingHours: {
      "Monday - Friday": "9:00 AM - 5:00 PM",
      Saturday: "10:00 AM - 3:00 PM",
      Sunday: "Emergency Only",
    },
    phone: "+213 123 456 790",
    email: "dr.khelifi@healthyfamilycare.dz",
  },
  "karim-messaoudi": {
    id: "karim-messaoudi",
    name: "Dr. Karim Messaoudi",
    specialty: "General Surgeon",
    yearsExperience: "18+ years",
    image: "/professional-surgeon-doctor-algeria-medical.jpg",
    icon: Scissors,
    color: "accent",
    rating: 4.8,
    reviews: 108,
    languages: ["Arabic", "French", "English", "Spanish"],
    location: "Central Medical Hospital, Algiers",
    availability: "Available this week",
    diplomas: ["MD - University of Oran", "General Surgery Residency", "Minimally Invasive Surgery Fellowship"],
    bio: "Dr. Karim Messaoudi is a senior general surgeon with 18 years of extensive experience in various surgical procedures. He specializes in minimally invasive surgery, emergency procedures, and post-operative care. Dr. Messaoudi is known for his precision, compassionate care, and commitment to patient safety.",
    services: [
      "Minimally Invasive Surgery",
      "Emergency Surgery",
      "Abdominal Surgery",
      "Hernia Repair",
      "Gallbladder Surgery",
      "Post-operative Care",
    ],
    portfolio: [
      {
        title: "Advanced Laparoscopic Procedures",
        description: "Performed over 500 laparoscopic surgeries with minimal complications",
        image: "/modern-surgical-suite-operating-room-medical.jpg",
      },
      {
        title: "Emergency Surgery Excellence",
        description: "Led emergency surgical team with 99% success rate in critical cases",
        image: "/emergency-surgery-team.jpg",
      },
      {
        title: "Surgical Training Program",
        description: "Trained 25+ junior surgeons in advanced surgical techniques",
        image: "/surgical-training-program.jpg",
      },
      {
        title: "Medical Innovation",
        description: "Introduced 3 new minimally invasive techniques to the hospital",
        image: "/medical-innovation-surgery.jpg",
      },
    ],
    workingHours: {
      "Monday - Friday": "7:00 AM - 7:00 PM",
      Saturday: "8:00 AM - 4:00 PM",
      Sunday: "On-call for Emergencies",
    },
    phone: "+213 123 456 791",
    email: "dr.messaoudi@healthyfamilycare.dz",
  },
}

export default function DoctorProfilePage({ params }: { params: { slug: string } }) {
  const doctor = doctorsData[params.slug as keyof typeof doctorsData]

  if (!doctor) {
    notFound()
  }

  const IconComponent = doctor.icon

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Doctor Hero Section */}
      <section className="pt-10 pb-8 border-b">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Doctor Info */}
            <div className="md:w-2/3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                <Link href="/doctors" className="hover:text-primary">Doctors</Link>
                <ChevronRight className="h-3 w-3" />
                <span>{doctor.specialty}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">{doctor.name}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-background shadow-lg">
                    <Image 
                      src={doctor.image || "/placeholder.svg"}
                      alt={doctor.name}
                      width={112}
                      height={112}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-8 h-8 bg-${doctor.color} rounded-full flex items-center justify-center border-2 border-background`}>
                    <IconComponent className="h-4 w-4 text-white" />
                  </div>
                </div>

                <div>
                  <h1 className="text-3xl md:text-4xl font-bold">{doctor.name}</h1>
                  <div className="flex items-center gap-2 flex-wrap mt-1">
                    <span className={`bg-${doctor.color}/10 text-${doctor.color} px-2.5 py-1 rounded-full text-xs font-medium`}>
                      {doctor.specialty}
                    </span>
                    <div className="flex items-center gap-1 text-sm">
                      <div className="flex">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < Math.floor(doctor.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-yellow-100 text-yellow-100'}`} />
                        ))}
                      </div>
                      <span className="font-medium">{doctor.rating}</span>
                      <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
                    </div>
                    <span className="inline-flex items-center bg-green-50 text-green-700 rounded-md px-2 py-1 text-xs">
                      <Calendar className="h-3 w-3 mr-1" />
                      {doctor.availability}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex gap-3 items-center p-3 border rounded-lg">
                  <div className="bg-primary/10 p-2 rounded-md">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-medium">{doctor.yearsExperience}</p>
                  </div>
                </div>
                <div className="flex gap-3 items-center p-3 border rounded-lg">
                  <div className="bg-primary/10 p-2 rounded-md">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium text-sm">{doctor.location ? doctor.location.split(',')[0] : "Medical Center"}</p>
                  </div>
                </div>
                <div className="flex gap-3 items-center p-3 border rounded-lg">
                  <div className="bg-primary/10 p-2 rounded-md">
                    <Languages className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Languages</p>
                    <p className="font-medium text-sm">{doctor.languages ? doctor.languages.join(", ") : "Arabic, French"}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <Button className="bg-[#1DB954] hover:bg-[#1DB954]/90 gap-2">
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </Button>
                <Button variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" />
                  Contact
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full" aria-label="Share">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full" aria-label="Save">
                  <Bookmark className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Availability Card */}
            <div className="md:w-1/3">
              <Card className="border-primary/10 shadow-lg">
                <CardHeader className="bg-[#1DB954] text-white">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Availability Schedule
                  </CardTitle>
                  <CardDescription className="text-white/90">
                    Book your appointment during these hours
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {Object.entries(doctor.workingHours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between items-center">
                        <span className="font-medium">{day}</span>
                        <span>{hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/50 flex flex-col items-start gap-1 border-t">
                  <p className="text-sm font-medium flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#1DB954]" />
                    {doctor.phone}
                  </p>
                  <p className="text-sm flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#1DB954]" />
                    {doctor.email}
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center lg:text-left">
              About Dr. {doctor.name.split(" ").pop()}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center lg:text-left">{doctor.bio}</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-card">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-card-foreground mb-8 text-center">Services Offered</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {doctor.services.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <CheckCircle className="h-5 w-5 text-[#1DB954] flex-shrink-0" />
                  <span className="text-foreground font-medium">{typeof service === 'object' ? service.name : service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Professional Portfolio</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore Dr. {doctor.name.split(" ").pop()}'s achievements, research contributions, and patient success
                stories.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {doctor.portfolio.map((item, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Availability Section */}
      <section className="py-16 bg-[#121212] text-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-white">Contact & Availability</h2>
              <p className="text-lg text-white/80">
                Schedule your appointment or get in touch with Dr. {doctor.name.split(" ").pop()}'s office.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Working Hours */}
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Working Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(doctor.workingHours).map(([day, hours]) => (
                    <div
                      key={day}
                      className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0"
                    >
                      <span className="text-white/90 font-medium">{day}</span>
                      <span className="text-white">{hours}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#1DB954]" />
                    <div>
                      <p className="text-white/70 text-sm">Phone</p>
                      <p className="text-white font-medium">{doctor.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#1DB954]" />
                    <div>
                      <p className="text-white/70 text-sm">Email</p>
                      <p className="text-white font-medium">{doctor.email}</p>
                    </div>
                  </div>
                  <div className="pt-4">
                    <Button
                      className="w-full bg-[#1DB954] hover:bg-[#1DB954]/90 text-white font-semibold py-3"
                      size="lg"
                    >
                      <Calendar className="h-5 w-5 mr-2" />
                      Book an Appointment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Details Tabs */}
      <section className="py-10">
        <div className="container px-4">
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid grid-cols-5 w-full max-w-3xl mb-8">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            
            {/* About Tab */}
            <TabsContent value="about" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>About {doctor.name}</CardTitle>
                  <CardDescription>Professional background and specialization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-3">Biography</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {doctor.bio}
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="text-lg font-medium mb-3">Areas of Expertise</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                      {(doctor.specializations || doctor.services || []).slice(0, 6).map((item, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-[#1DB954] mt-0.5" />
                          <span>{typeof item === 'object' ? item.name : item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Certifications & Awards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {(doctor.certifications || doctor.diplomas || []).slice(0, 3).map((certification, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <Medal className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{typeof certification === 'object' ? certification.title : certification}</p>
                        {typeof certification === 'object' && (
                          <p className="text-sm text-muted-foreground">{certification.issuer}, {certification.year}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Experience Tab */}
            <TabsContent value="experience" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Professional Experience</CardTitle>
                  <CardDescription>Career history and positions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {(doctor.experience || doctor.workExperience || []).map((exp, index) => (
                      <div key={index} className="relative pl-8 pb-8 border-l-2 border-muted last:border-l-transparent last:pb-0">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-lg font-medium">{exp.position}</h4>
                            <Badge variant="outline" className="text-xs">
                              {exp.startYear ? `${exp.startYear} - ${exp.endYear || 'Present'}` : exp.period}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{exp.institution}, {exp.location || ''}</p>
                          {exp.description && <p className="text-sm mt-2">{exp.description}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookText className="h-5 w-5" />
                    Publications & Research
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {(doctor.publications || []).slice(0, 3).map((pub, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <FileText className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{pub.title}</p>
                        <p className="text-sm text-muted-foreground">{pub.journal}, {pub.year}</p>
                        {pub.link && (
                          <Link href={pub.link} className="text-sm text-primary flex items-center gap-1 mt-1 hover:underline">
                            Read publication <External className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Education Tab */}
            <TabsContent value="education" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Educational Background</CardTitle>
                  <CardDescription>Academic qualifications and training</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {(doctor.education || []).slice(0, 3).map((edu, index) => (
                      <div key={index} className="relative pl-8 pb-8 border-l-2 border-muted last:border-l-transparent last:pb-0">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-lg font-medium">{edu.degree}</h4>
                            <Badge variant="outline" className="text-xs">
                              {edu.year}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {edu.institution}, {edu.location || ''}
                          </p>
                          {edu.honors && <p className="text-sm italic">{edu.honors}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Professional Development
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {(doctor.training || []).slice(0, 3).map((training, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <Certificate className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{training.course}</p>
                        <p className="text-sm text-muted-foreground">{training.provider}, {training.year}</p>
                        <p className="text-sm">{training.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Services Tab */}
            <TabsContent value="services" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Medical Services</CardTitle>
                  <CardDescription>Treatments and procedures offered</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {doctor.services?.map((service, index) => (
                      <Card key={index} className="border border-primary/10 overflow-hidden">
                        <div className={`h-2 bg-${doctor.color}`}></div>
                        <CardHeader>
                          <CardTitle className="text-lg">{typeof service === 'object' ? service.name : service}</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-sm text-muted-foreground">{typeof service === 'object' ? service.description : ""}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between border-t bg-muted/30 p-3">
                          {typeof service === 'object' && (
                            <>
                              <span className="text-sm font-medium">Duration: {service.duration}</span>
                              <span className="text-sm font-medium">{service.price}</span>
                            </>
                          )}
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Insurance & Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Accepted Insurance Plans</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-2">
                      {(doctor.insurance || [
                        "CNAS",
                        "CASNOS",
                        "Military Health Insurance",
                        "International Health Insurance"
                      ]).slice(0, 6).map((ins, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-[#1DB954]" />
                          <span className="text-sm">{ins}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator className="my-6" />
                  
                  <div>
                    <h3 className="font-medium mb-3">Payment Methods</h3>
                    <div className="flex flex-wrap gap-3">
                      <div className="border rounded-md px-3 py-2 text-sm flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        Credit/Debit Card
                      </div>
                      <div className="border rounded-md px-3 py-2 text-sm flex items-center gap-2">
                        <Banknote className="h-4 w-4" />
                        Cash
                      </div>
                      <div className="border rounded-md px-3 py-2 text-sm flex items-center gap-2">
                        <Building className="h-4 w-4" />
                        Insurance
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Reviews Tab */}
            <TabsContent value="reviews" className="space-y-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Patient Reviews</CardTitle>
                    <CardDescription>Feedback from previous patients</CardDescription>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">{doctor.rating}</div>
                    <div className="flex justify-center mt-1">
                      {Array(5).fill(0).map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(doctor.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-yellow-100 text-yellow-100'}`} />
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Based on {doctor.reviews} reviews</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {(doctor.patientReviews || doctor.testimonials || []).map((review, index) => (
                      <div key={index} className="border-b last:border-0 pb-6 last:pb-0">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={review.avatar || "/placeholder-user.jpg"} />
                              <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{review.name}</p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>{review.date}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex">
                            {Array(5).fill(0).map((_, i) => (
                              <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-yellow-100 text-yellow-100'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm leading-relaxed mt-3">"{review.comment}"</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-center border-t pt-6">
                  <Button variant="outline" className="w-full">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Write a Review
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  )
}

// Generate static params for all doctors
export function generateStaticParams() {
  return Object.keys(doctorsData).map((slug) => ({
    slug: slug,
  }))
}
