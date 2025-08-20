'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'residential', name: 'Residential' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'industrial', name: 'Industrial' },
    { id: 'retail', name: 'Retail' }
  ]

  const projects = [
    {
      id: 1,
      title: 'A tunnel in Talas, Turkey',
      category: 'commercial',
      description: 'PCT3030-B22A - Light source 220lm/w, with optics efficiency rate 92%, power efficiency rate 92%',
      image: '/api/placeholder/400/300',
      savings: '170lm/w Efficacy',
      location: 'Talas, Turkey'
    },
    {
      id: 2,
      title: 'A section of road in Poland',
      category: 'commercial',
      description: 'XPH5050-F24B - With the light source efficacy of 245Lm/W and combined efficiency 78%',
      image: '/api/placeholder/400/300',
      savings: '190lm/w Efficacy',
      location: 'Poland'
    },
    {
      id: 3,
      title: 'A tunnel in Gruyec, Poland',
      category: 'industrial',
      description: 'EMC3030-B22A - The light source is 220lm/w, efficiency rate of whole lamp about 78%',
      image: '/api/placeholder/400/300',
      savings: '170lm/w Efficacy',
      location: 'Gruyec, Poland'
    },
    {
      id: 4,
      title: 'A stretch of road in Turkey',
      category: 'commercial',
      description: 'XPH7070-I25B - Light efficacy of light source is 255lm/w, voltage is 54V',
      image: '/api/placeholder/400/300',
      savings: '200lm/w Efficacy',
      location: 'Turkey'
    },
    {
      id: 5,
      title: 'A road in Mexico',
      category: 'commercial',
      description: 'PCT5050-A22B - Light efficacy of light source is 225lm/w, whole lamp efficiency 78%',
      image: '/api/placeholder/400/300',
      savings: '175lm/w Efficacy',
      location: 'Mexico'
    },
    {
      id: 6,
      title: 'A stadium in Brazil',
      category: 'retail',
      description: 'XPH7070-MI25B - Ball-head structure, illuminance 20% higher than flat structure',
      image: '/api/placeholder/400/300',
      savings: '180lm/w Efficacy',
      location: 'Brazil'
    }
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <section id="cases" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">Cases</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Real-World Project Applications
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover how our high-efficacy LED products deliver exceptional performance in real-world 
            applications across different countries and challenging environments.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className="mb-2"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <Dialog key={project.id}>
              <DialogTrigger asChild>
                <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <div className="text-center p-8">
                        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          <div className="w-8 h-8 bg-primary/40 rounded-full" />
                        </div>
                        <div className="text-sm text-muted-foreground">Project Image</div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium text-green-600">{project.savings}</span>
                      <span className="text-muted-foreground">{project.location}</span>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{project.title}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <div className="w-12 h-12 bg-primary/40 rounded-full" />
                      </div>
                      <div className="text-muted-foreground">Project Gallery</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Project Details</h4>
                      <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                      <div className="space-y-2 text-sm">
                        <div><strong>Location:</strong> {project.location}</div>
                        <div><strong>Category:</strong> {project.category.charAt(0).toUpperCase() + project.category.slice(1)}</div>
                        <div><strong>Energy Savings:</strong> <span className="text-green-600">{project.savings}</span></div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Key Features</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• High-efficiency LED fixtures</li>
                        <li>• Smart control systems</li>
                        <li>• Professional installation</li>
                        <li>• 5-year warranty included</li>
                        <li>• Ongoing maintenance support</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who have transformed their spaces with our LED solutions. 
            Get a free consultation and custom quote today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">Get Free Quote</Button>
            <Button variant="outline" size="lg">View All Projects</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

