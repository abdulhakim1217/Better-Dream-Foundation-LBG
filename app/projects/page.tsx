import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Heart, Globe, Users, Target, MapPin, Calendar } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Projects - Making a Difference Worldwide",
  description:
    "Explore Better Dream Foundation's impactful projects across education, healthcare, environment, and community development in 15 countries.",
}

const projects = [
  {
    id: 1,
    title: "Digital Learning Centers",
    category: "Education",
    location: "Tamale, Ghana",
    status: "Active",
    description:
      "Establishing computer labs and digital literacy programs in rural schools to bridge the digital divide and prepare students for the modern economy.",
    impact: "2,500 students trained",
    duration: "2023 - 2025",
    image: "/images/digital-learning-center.jpg",
    icon: BookOpen,
    color: "blue",
  },
  {
    id: 2,
    title: "Mobile Health Clinics",
    category: "Healthcare",
    location: "Kumasi, Ghana",
    status: "Active",
    description:
      "Bringing essential healthcare services to remote villages through mobile clinics staffed with qualified medical professionals.",
    impact: "15,000 patients served",
    duration: "2022 - 2024",
    image: "/images/mobile-health-clinic.jpg",
    icon: Heart,
    color: "red",
  },
  {
    id: 3,
    title: "Clean Water Initiative",
    category: "Environment",
    location: "Northern Ghana",
    status: "Completed",
    description:
      "Installing water purification systems and teaching communities about water conservation and hygiene practices.",
    impact: "50 communities served",
    duration: "2021 - 2023",
    image: "/placeholder.svg?height=300&width=400",
    icon: Globe,
    color: "green",
  },
  {
    id: 4,
    title: "Women's Empowerment Program",
    category: "Women Empowerment",
    location: "Konongo, Ghana",
    status: "Active",
    description:
      "Providing vocational training, microfinance opportunities, and leadership development for women in rural communities.",
    impact: "1,200 women empowered",
    duration: "2023 - 2026",
    image: "/images/womens-empowerment-program.jpg",
    icon: Users,
    color: "purple",
  },
  {
    id: 5,
    title: "Youth Leadership Academy",
    category: "Community Development",
    location: "Daboya, Ghana",
    status: "Active",
    description:
      "Training young leaders to become change agents in their communities through leadership skills and civic engagement programs.",
    impact: "500 youth leaders trained",
    duration: "2022 - 2025",
    image: "/images/youth-leadership-conference.jpg",
    icon: Users,
    color: "yellow",
  },
  {
    id: 6,
    title: "Capacity Building Workshops",
    category: "Professional Development",
    location: "Ghana",
    status: "Ongoing",
    description:
      "Organizing and participating in professional development workshops and training programs to build local capacity and strengthen partnerships.",
    impact: "200+ professionals trained",
    duration: "Ongoing",
    image: "/images/capacity-building-workshop.jpg",
    icon: Target,
    color: "orange",
  },
]

const categories = [
  { name: "All", count: projects.length },
  { name: "Education", count: projects.filter((p) => p.category === "Education").length },
  { name: "Healthcare", count: projects.filter((p) => p.category === "Healthcare").length },
  { name: "Environment", count: projects.filter((p) => p.category === "Environment").length },
  { name: "Women Empowerment", count: projects.filter((p) => p.category === "Women Empowerment").length },
  { name: "Community Development", count: projects.filter((p) => p.category === "Community Development").length },
  { name: "Professional Development", count: projects.filter((p) => p.category === "Professional Development").length },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Projects</h1>
            <p className="text-xl lg:text-2xl text-primary-foreground/80">
              Discover how we're making a difference in communities worldwide through our comprehensive development
              programs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">100+</div>
              <div className="text-gray-600 dark:text-gray-300">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">15</div>
              <div className="text-gray-600 dark:text-gray-300">Regions Serving</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600 dark:text-gray-300">Lives Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">100+</div>
              <div className="text-gray-600 dark:text-gray-300">Volunteers</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant="outline"
                className="hover:bg-primary hover:text-white bg-transparent dark:bg-transparent dark:text-gray-300 dark:border-gray-600 dark:hover:bg-primary dark:hover:text-white"
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => {
              const IconComponent = project.icon
              return (
                <Card
                  key={project.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow dark:bg-gray-800 dark:border-gray-700"
                >
                  <div className="relative">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge
                        variant={
                          project.status === "Active"
                            ? "default"
                            : project.status === "Completed"
                              ? "secondary"
                              : "outline"
                        }
                        className="bg-white/90 text-gray-900 dark:bg-gray-800/90 dark:text-gray-100"
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          project.color === "blue"
                            ? "bg-primary/10 dark:bg-primary/20"
                            : project.color === "red"
                              ? "bg-red-100 dark:bg-red-900"
                              : project.color === "green"
                                ? "bg-green-100 dark:bg-green-900"
                                : project.color === "purple"
                                  ? "bg-purple-100 dark:bg-purple-900"
                                  : project.color === "yellow"
                                    ? "bg-yellow-100 dark:bg-yellow-900"
                                    : "bg-orange-100 dark:bg-orange-900"
                        }`}
                      >
                        <IconComponent
                          className={`h-4 w-4 ${
                            project.color === "blue"
                              ? "text-primary"
                              : project.color === "red"
                                ? "text-red-600"
                                : project.color === "green"
                                  ? "text-green-600"
                                  : project.color === "purple"
                                    ? "text-purple-600"
                                    : project.color === "yellow"
                                      ? "text-yellow-600"
                                      : "text-orange-600"
                          }`}
                        />
                      </div>
                      <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                        {project.category}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-semibold mb-3 dark:text-white">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">{project.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <MapPin className="h-4 w-4 mr-2" />
                        {project.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Calendar className="h-4 w-4 mr-2" />
                        {project.duration}
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-4">
                      <div className="text-sm font-medium text-primary dark:text-primary">Impact</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">{project.impact}</div>
                    </div>

                    <Link
                      href={`/projects/${project.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-primary hover:underline dark:text-primary"
                    >
                      Learn more →
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">Want to Support Our Projects?</h2>
          <p className="text-xl text-primary/80 mb-8 max-w-2xl mx-auto">
            Your contribution can help us expand our impact and reach more communities in need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg">
                <Heart className="mr-2 h-5 w-5" />
                Donate Now
              </Button>
            </Link>
            <Link href="/get-involved">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 text-lg bg-transparent"
              >
                <Users className="mr-2 h-5 w-5" />
                Volunteer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
