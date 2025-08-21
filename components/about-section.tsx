import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, Lightbulb, Shield, Zap } from 'lucide-react'

export function AboutSection() {
  const features = [
    {
      icon: Lightbulb,
      title: 'Innovative Design',
      description: 'Cutting-edge LED technology with modern aesthetics'
    },
    {
      icon: Zap,
      title: 'Energy Efficient',
      description: 'Save up to 80% on energy costs with our LED solutions'
    },
    {
      icon: Shield,
      title: 'Reliable Quality',
      description: 'Premium components with extended warranties'
    },
    {
      icon: CheckCircle,
      title: 'Professional Service',
      description: 'Expert consultation, installation, and support'
    }
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <Badge variant="outline" className="text-lg px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">About EVERBRITE</Badge>
              <h2 className="text-3xl md:text-4xl font-bold">
                High Efficacy Leader in
                <span className="block text-primary">Optoelectronic Products</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Based in USA, with Innovations from Silicon Valley in California, Manlux Technologies is High Efficacy Leader 
                focusing on the research, development and design of high efficiency optoelectronic products. The company has a 
                strong technical foundation in the field of outdoor high performance lighting.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">CEO - John S. Morreale</h3>
              <p className="text-muted-foreground">
                Mr. John S. Morreale is CEO of Manlux. He has extensive experience in operations management, 
                business development, project management, and financial management. He previously served as President 
                and General Manager of Spectrum Plastics, Vice President of Business Development at Illumitex, 
                Vice President and General Manager at ETI LED.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>8000m²+ 100 thousand-level dust-free plants</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>Over ten years working experience core team</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>International OEM quality certification</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>Full coverage of LM-80 product certification</span>
                </li>
              </ul>
            </div>


          </div>

          {/* Right content - Feature grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="mx-auto p-3 bg-primary/10 rounded-full w-fit mb-3">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">15+</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}

