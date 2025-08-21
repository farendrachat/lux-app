import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Home, Building2, Factory, Store, ArrowRight } from 'lucide-react'

export function ProductsSection() {
  const services = [
    {
      icon: Home,
      title: 'PCT Family',
      description: 'High performance LED products suitable for various outdoor applications.',
      features: ['PCT 2835 Series', 'PCT 3030 Series', 'PCT 5050 Series', 'High Efficacy Design'],
      highlight: 'High Efficacy Leader'
    },
    {
      icon: Building2,
      title: 'XPH Family',
      description: 'Products suitable for schemes enabling high luminous efficacy in outdoor applications.',
      features: ['Algoflon XPH Material', 'PECVD Technology', '5% Year-on-Year Efficacy Increase', 'Enhanced UV Resistance'],
      highlight: 'Up to 255Lm/W'
    },
    {
      icon: Factory,
      title: 'EMC Family',
      description: 'Enhanced performance LED solutions for demanding applications.',
      features: ['EMC 3030 Series', 'EMC 5050 Series', 'Superior Gas Tightness', 'Proven Performance'],
      highlight: 'Reliable Quality'
    },
    {
      icon: Store,
      title: 'MAX Family',
      description: 'Maximum performance LED products designed for extreme efficiency.',
      features: ['MAX 2835 Series', 'MAX 3030 Series', 'MAX 5050 Series', 'Ultimate Performance'],
      highlight: 'Maximum Efficacy'
    }
  ]

  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="text-lg px-6 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white border-0 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mb-4">Our Products</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            High Efficacy LED Product Families
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive product portfolio focusing on high efficiency optoelectronic products with 
            outstanding performance for outdoor high performance lighting applications.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto p-4 bg-primary/10 rounded-full w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t">
                  <div className="text-lg font-semibold text-primary mb-3">{service.highlight}</div>
                  <Button variant="outline" className="w-full group/button bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold">
                    View Products
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>


      </div>
    </section>
  )
}

