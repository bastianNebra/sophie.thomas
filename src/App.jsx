import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Heart, 
  Calendar, 
  MapPin, 
  Users, 
  Camera, 
  Gift, 
  MessageCircle, 
  Mail, 
  Phone, 
  Instagram, 
  Facebook,
  Clock,
  Car,
  Utensils,
  Music,
  Flower,
  Star,
  Download,
  Lock,
  Menu,
  X
} from 'lucide-react'
import './App.css'

// Import images
import heroImage from './assets/tFE1qqU56xR9.jpg'
import galleryImage1 from './assets/Xx9C99Nkf5YX.jpeg'
import galleryImage2 from './assets/JmguSSnEP6ZW.jpg'
import galleryImage3 from './assets/rWRokmeaQjOU.jpg'
import weddingVenue from './assets/yw5VmqPRemx2.jpeg'

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Accueil', icon: Heart },
    { path: '/programme', label: 'Programme', icon: Calendar },
    { path: '/lieu', label: 'Lieu & Hébergements', icon: MapPin },
    { path: '/rsvp', label: 'RSVP', icon: Users },
    { path: '/galerie-fiancailles', label: 'Galerie Fiançailles', icon: Camera },
    { path: '/galerie-mariage', label: 'Galerie Mariage', icon: Camera },
    { path: '/prestataires', label: 'Prestataires', icon: Star },
    { path: '/cadeaux', label: 'Liste de Mariage', icon: Gift },
    { path: '/livre-or', label: 'Livre d\'Or', icon: MessageCircle },
    { path: '/contact', label: 'Contact', icon: Mail },
    { path: '/avis', label: 'Avis Clients', icon: Star }
  ]

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="font-playfair text-2xl font-bold text-primary">
            S & T
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-8">
            {navItems.slice(0, 6).map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-primary bg-primary/10'
                      : 'text-gray-700 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-primary/10">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-primary bg-primary/10'
                        : 'text-gray-700 hover:text-primary hover:bg-primary/5'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Home Page Component
const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="font-playfair text-6xl md:text-8xl font-bold text-primary mb-6">
              Sophie & Thomas
            </h1>
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="h-px bg-primary/30 w-16"></div>
              <Heart className="w-8 h-8 text-primary animate-pulse" />
              <div className="h-px bg-primary/30 w-16"></div>
            </div>
            <p className="font-inter text-xl md:text-2xl text-gray-700 mb-8">
              Nous nous marions le
            </p>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 romantic-shadow inline-block">
              <p className="font-playfair text-3xl md:text-4xl font-bold text-primary mb-2">
                15 Juin 2025
              </p>
              <p className="font-inter text-lg text-gray-600">
                Château de Malmaison, Paris
              </p>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-gradient-to-b from-white to-secondary/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Notre Histoire
            </h2>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                Tout a commencé par un regard échangé dans un café parisien par une matinée d'automne. 
                Sophie lisait un livre de poésie, Thomas dessinait dans son carnet. Le destin a voulu 
                qu'ils se rencontrent autour d'une tasse de café renversée et d'un sourire partagé.
              </p>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                Trois années plus tard, lors d'un voyage en Toscane, Thomas a demandé Sophie en mariage 
                au coucher du soleil, dans un champ de tournesols. Elle a dit oui, les larmes aux yeux, 
                entourée de cette beauté naturelle qui reflétait parfaitement leur amour.
              </p>
              <p className="font-inter text-lg text-gray-700 leading-relaxed">
                Aujourd'hui, nous avons hâte de célébrer ce moment magique avec vous, nos proches les plus chers.
              </p>
            </div>
            <div className="relative">
              <img 
                src={galleryImage1} 
                alt="Sophie et Thomas" 
                className="rounded-2xl romantic-shadow hover-lift w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 gold-gradient rounded-full flex items-center justify-center animate-float">
                <Heart className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="section-padding bg-primary/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover-lift glass-effect border-0">
              <CardContent className="pt-8">
                <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-bold text-primary mb-2">Date</h3>
                <p className="font-inter text-gray-700">15 Juin 2025</p>
                <p className="font-inter text-sm text-gray-500">15h00 - 02h00</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-lift glass-effect border-0">
              <CardContent className="pt-8">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-bold text-primary mb-2">Lieu</h3>
                <p className="font-inter text-gray-700">Château de Malmaison</p>
                <p className="font-inter text-sm text-gray-500">92500 Rueil-Malmaison</p>
              </CardContent>
            </Card>
            
            <Card className="text-center hover-lift glass-effect border-0">
              <CardContent className="pt-8">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-playfair text-xl font-bold text-primary mb-2">Invités</h3>
                <p className="font-inter text-gray-700">120 personnes</p>
                <p className="font-inter text-sm text-gray-500">Famille & Amis</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

// Programme Page Component
const ProgrammePage = () => {
  const schedule = [
    {
      time: "14h30",
      title: "Accueil des invités",
      description: "Vin d'honneur et petits fours",
      location: "Jardins du château",
      icon: Users
    },
    {
      time: "15h00",
      title: "Cérémonie civile",
      description: "Échange des vœux et signatures",
      location: "Salon d'honneur",
      icon: Heart
    },
    {
      time: "16h00",
      title: "Cérémonie religieuse",
      description: "Bénédiction nuptiale",
      location: "Chapelle Sainte-Marie",
      icon: Heart
    },
    {
      time: "17h30",
      title: "Cocktail",
      description: "Champagne et canapés",
      location: "Terrasse panoramique",
      icon: Utensils
    },
    {
      time: "20h00",
      title: "Dîner de gala",
      description: "Menu gastronomique 5 services",
      location: "Grande salle de réception",
      icon: Utensils
    },
    {
      time: "23h00",
      title: "Ouverture du bal",
      description: "Première danse des mariés",
      location: "Piste de danse",
      icon: Music
    },
    {
      time: "00h00",
      title: "Soirée dansante",
      description: "DJ et animations",
      location: "Piste de danse",
      icon: Music
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Programme du Mariage
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
            <p className="font-inter text-lg text-gray-700">
              Découvrez le déroulement de notre journée spéciale
            </p>
          </div>

          <div className="space-y-6">
            {schedule.map((event, index) => {
              const Icon = event.icon
              return (
                <Card key={index} className="hover-lift romantic-shadow border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h3 className="font-playfair text-xl font-bold text-primary">
                            {event.title}
                          </h3>
                          <Badge variant="secondary" className="w-fit">
                            <Clock className="w-4 h-4 mr-1" />
                            {event.time}
                          </Badge>
                        </div>
                        <p className="font-inter text-gray-700 mb-2">{event.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="w-4 h-4 mr-1" />
                          {event.location}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

// Lieu Page Component
const LieuPage = () => {
  const accommodations = [
    {
      name: "Hôtel Le Malmaison",
      type: "Hôtel 4 étoiles",
      distance: "500m du château",
      price: "À partir de 120€/nuit",
      phone: "01 47 32 35 75",
      features: ["Parking gratuit", "Petit-déjeuner inclus", "WiFi"]
    },
    {
      name: "Ibis Rueil-Malmaison",
      type: "Hôtel 3 étoiles",
      distance: "1.2km du château",
      price: "À partir de 85€/nuit",
      phone: "01 47 14 48 48",
      features: ["Parking payant", "Restaurant", "Climatisation"]
    },
    {
      name: "Chambres d'hôtes Les Roses",
      type: "Maison d'hôtes",
      distance: "800m du château",
      price: "À partir de 95€/nuit",
      phone: "06 12 34 56 78",
      features: ["Jardin privatif", "Petit-déjeuner maison", "Parking"]
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Lieu & Hébergements
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
          </div>

          {/* Venue Section */}
          <div className="mb-16">
            <Card className="overflow-hidden romantic-shadow border-0">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={weddingVenue} 
                    alt="Château de Malmaison" 
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <h2 className="font-playfair text-3xl font-bold text-primary mb-4">
                    Château de Malmaison
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="font-inter font-medium">Adresse</p>
                        <p className="font-inter text-gray-700">Avenue du Château, 92500 Rueil-Malmaison</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Car className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="font-inter font-medium">Parking</p>
                        <p className="font-inter text-gray-700">200 places gratuites sur site</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <p className="font-inter font-medium">Transports</p>
                        <p className="font-inter text-gray-700">RER A - Station Rueil-Malmaison (10min à pied)</p>
                      </div>
                    </div>
                  </div>
                  <Button className="mt-6 gold-gradient text-white hover:opacity-90">
                    <MapPin className="w-4 h-4 mr-2" />
                    Voir sur Google Maps
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Accommodations Section */}
          <div>
            <h2 className="font-playfair text-3xl font-bold text-primary mb-8 text-center">
              Hébergements Recommandés
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {accommodations.map((hotel, index) => (
                <Card key={index} className="hover-lift romantic-shadow border-0">
                  <CardHeader>
                    <CardTitle className="font-playfair text-xl text-primary">
                      {hotel.name}
                    </CardTitle>
                    <p className="font-inter text-sm text-gray-600">{hotel.type}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <MapPin className="w-4 h-4 text-primary mr-2" />
                        {hotel.distance}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="w-4 h-4 text-primary mr-2" />
                        {hotel.phone}
                      </div>
                      <p className="font-inter font-medium text-primary">{hotel.price}</p>
                      <div className="space-y-1">
                        {hotel.features.map((feature, idx) => (
                          <Badge key={idx} variant="secondary" className="mr-1 mb-1">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// RSVP Page Component
const RSVPPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guests: '1',
    dietary: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          guests: formData.guests,
          dietary: formData.dietary,
          message: formData.message
        })
      })
      
      if (response.ok) {
        alert('Merci pour votre confirmation ! Nous avons bien reçu votre réponse.')
        setFormData({
          name: '',
          email: '',
          guests: '1',
          dietary: '',
          message: ''
        })
      } else {
        throw new Error('Erreur lors de l\'envoi')
      }
    } catch (error) {
      alert('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Confirmation de Présence
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
            <p className="font-inter text-lg text-gray-700">
              Merci de confirmer votre présence avant le 1er mai 2025
            </p>
          </div>

          <Card className="romantic-shadow border-0">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="font-inter font-medium">
                    Nom complet *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="mt-2"
                    placeholder="Votre nom et prénom"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="font-inter font-medium">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="mt-2"
                    placeholder="votre.email@exemple.com"
                  />
                </div>

                <div>
                  <Label htmlFor="guests" className="font-inter font-medium">
                    Nombre d'accompagnants
                  </Label>
                  <select
                    id="guests"
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    className="mt-2 w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="1">Moi seul(e)</option>
                    <option value="2">Moi + 1 accompagnant</option>
                    <option value="3">Moi + 2 accompagnants</option>
                    <option value="4">Moi + 3 accompagnants</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="dietary" className="font-inter font-medium">
                    Régimes alimentaires particuliers
                  </Label>
                  <Input
                    id="dietary"
                    type="text"
                    value={formData.dietary}
                    onChange={(e) => setFormData({...formData, dietary: e.target.value})}
                    className="mt-2"
                    placeholder="Végétarien, sans gluten, allergies..."
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="font-inter font-medium">
                    Message pour les mariés
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="mt-2"
                    placeholder="Un petit mot doux pour Sophie et Thomas..."
                    rows={4}
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full gold-gradient text-white hover:opacity-90 py-3">
                  <Heart className="w-5 h-5 mr-2" />
                  {isSubmitting ? 'Envoi en cours...' : 'Confirmer ma présence'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

// Gallery Components (Protected)
const GalleryPage = ({ title, type }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    // Simple password check (in real app, this would be more secure)
    if (password === 'sophie2025' || password === 'thomas2025') {
      setIsAuthenticated(true)
    } else {
      alert('Mot de passe incorrect')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <Card className="w-full max-w-md romantic-shadow border-0">
          <CardHeader className="text-center">
            <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
            <CardTitle className="font-playfair text-2xl text-primary">
              {title}
            </CardTitle>
            <p className="font-inter text-gray-600">
              Cette galerie est protégée par mot de passe
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <Label htmlFor="password" className="font-inter font-medium">
                  Mot de passe
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2"
                  placeholder="Entrez le mot de passe"
                />
              </div>
              <Button type="submit" className="w-full gold-gradient text-white hover:opacity-90">
                Accéder à la galerie
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Sample gallery images (in real app, these would come from your backend)
  const galleryImages = [
    { src: galleryImage1, alt: "Photo 1" },
    { src: galleryImage2, alt: "Photo 2" },
    { src: galleryImage3, alt: "Photo 3" },
    { src: heroImage, alt: "Photo 4" },
    { src: weddingVenue, alt: "Photo 5" },
    { src: galleryImage1, alt: "Photo 6" }
  ]

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              {title}
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
            {type === 'wedding' && (
              <Button className="gold-gradient text-white hover:opacity-90">
                <Download className="w-4 h-4 mr-2" />
                Télécharger toutes les photos
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl hover-lift">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// Prestataires Page Component
const PrestatairesPage = () => {
  const vendors = [
    {
      name: "Élégance Florale",
      category: "Fleuriste",
      phone: "01 42 36 78 90",
      email: "contact@elegance-florale.fr",
      website: "www.elegance-florale.fr",
      instagram: "@elegance_florale",
      description: "Créations florales sur mesure pour votre mariage",
      icon: Flower
    },
    {
      name: "DJ Harmony",
      category: "Animation musicale",
      phone: "06 78 90 12 34",
      email: "dj@harmony-events.fr",
      website: "www.harmony-events.fr",
      instagram: "@dj_harmony",
      description: "Animation et sonorisation pour une soirée inoubliable",
      icon: Music
    },
    {
      name: "Saveurs d'Exception",
      category: "Traiteur",
      phone: "01 45 67 89 01",
      email: "info@saveurs-exception.fr",
      website: "www.saveurs-exception.fr",
      instagram: "@saveurs_exception",
      description: "Gastronomie française raffinée",
      icon: Utensils
    },
    {
      name: "Objectif Mariage",
      category: "Photographe",
      phone: "06 12 34 56 78",
      email: "photo@objectif-mariage.fr",
      website: "www.objectif-mariage.fr",
      instagram: "@objectif_mariage",
      description: "Reportage photo et vidéo de mariage",
      icon: Camera
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Nos Prestataires
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
            <p className="font-inter text-lg text-gray-700">
              Découvrez les professionnels qui nous accompagnent
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {vendors.map((vendor, index) => {
              const Icon = vendor.icon
              return (
                <Card key={index} className="hover-lift romantic-shadow border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-playfair text-xl font-bold text-primary">
                            {vendor.name}
                          </h3>
                          <Badge variant="secondary">{vendor.category}</Badge>
                        </div>
                        <p className="font-inter text-gray-700 mb-4">{vendor.description}</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center">
                            <Phone className="w-4 h-4 text-primary mr-2" />
                            <a href={`tel:${vendor.phone}`} className="text-gray-700 hover:text-primary">
                              {vendor.phone}
                            </a>
                          </div>
                          <div className="flex items-center">
                            <Mail className="w-4 h-4 text-primary mr-2" />
                            <a href={`mailto:${vendor.email}`} className="text-gray-700 hover:text-primary">
                              {vendor.email}
                            </a>
                          </div>
                          <div className="flex items-center">
                            <Instagram className="w-4 h-4 text-primary mr-2" />
                            <a href={`https://instagram.com/${vendor.instagram.replace('@', '')}`} 
                               className="text-gray-700 hover:text-primary" target="_blank" rel="noopener noreferrer">
                              {vendor.instagram}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

// Cadeaux Page Component
const CadeauxPage = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Liste de Mariage
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
          </div>

          <Card className="romantic-shadow border-0 p-8">
            <div className="space-y-8">
              <Gift className="w-24 h-24 text-primary mx-auto" />
              <div>
                <h2 className="font-playfair text-2xl font-bold text-primary mb-4">
                  Votre présence est notre plus beau cadeau
                </h2>
                <p className="font-inter text-lg text-gray-700 mb-8">
                  Si toutefois vous souhaitez nous faire plaisir, nous avons créé une liste de mariage 
                  pour nous aider à commencer notre nouvelle vie ensemble.
                </p>
              </div>
              
              <div className="space-y-4">
                <Button className="gold-gradient text-white hover:opacity-90 w-full md:w-auto">
                  <Gift className="w-5 h-5 mr-2" />
                  Voir notre liste sur Zankyou
                </Button>
                <p className="font-inter text-sm text-gray-600">
                  Ou participez à notre voyage de noces
                </p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 w-full md:w-auto">
                  <Heart className="w-5 h-5 mr-2" />
                  Contribuer au voyage de noces
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

// Livre d'Or Page Component
const LivreOrPage = () => {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState({
    name: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Load messages on component mount
  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/guestbook')
      if (response.ok) {
        const data = await response.json()
        setMessages(data)
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/guestbook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newMessage)
      })
      
      if (response.ok) {
        const result = await response.json()
        setMessages([result.entry, ...messages])
        setNewMessage({ name: '', message: '' })
        alert('Merci pour votre message ! Il a été ajouté au livre d\'or.')
      } else {
        throw new Error('Erreur lors de l\'envoi')
      }
    } catch (error) {
      alert('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Livre d'Or
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
            <p className="font-inter text-lg text-gray-700">
              Laissez-nous un message pour immortaliser ce moment
            </p>
          </div>

          {/* Message Form */}
          <Card className="romantic-shadow border-0 mb-12">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="font-inter font-medium">
                    Votre nom *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={newMessage.name}
                    onChange={(e) => setNewMessage({...newMessage, name: e.target.value})}
                    className="mt-2"
                    placeholder="Votre nom ou celui de votre famille"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="font-inter font-medium">
                    Votre message *
                  </Label>
                  <Textarea
                    id="message"
                    required
                    value={newMessage.message}
                    onChange={(e) => setNewMessage({...newMessage, message: e.target.value})}
                    className="mt-2"
                    placeholder="Écrivez votre message pour Sophie et Thomas..."
                    rows={4}
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="gold-gradient text-white hover:opacity-90">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {isSubmitting ? 'Envoi en cours...' : 'Ajouter mon message'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Messages Display */}
          <div className="space-y-6">
            <h2 className="font-playfair text-2xl font-bold text-primary text-center">
              Messages de nos invités
            </h2>
            {isLoading ? (
              <div className="text-center py-8">
                <p className="font-inter text-gray-600">Chargement des messages...</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-8">
                <p className="font-inter text-gray-600">Aucun message pour le moment. Soyez le premier à laisser un message !</p>
              </div>
            ) : (
              messages.map((msg, index) => (
                <Card key={index} className="hover-lift romantic-shadow border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center flex-shrink-0">
                        <Heart className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-inter font-bold text-primary">{msg.name}</h3>
                          <span className="text-sm text-gray-500">{msg.created_at}</span>
                        </div>
                        <p className="font-inter text-gray-700 italic">"{msg.message}"</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

// Contact Page Component
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      if (response.ok) {
        alert('Merci pour votre message ! Nous vous répondrons rapidement.')
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        })
      } else {
        throw new Error('Erreur lors de l\'envoi')
      }
    } catch (error) {
      alert('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Contact
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
            <p className="font-inter text-lg text-gray-700">
              Une question ? N'hésitez pas à nous contacter
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="romantic-shadow border-0">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="font-inter font-medium">
                      Nom complet *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="mt-2"
                      placeholder="Votre nom et prénom"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-inter font-medium">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="mt-2"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject" className="font-inter font-medium">
                      Sujet *
                    </Label>
                    <Input
                      id="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="mt-2"
                      placeholder="Sujet de votre message"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="font-inter font-medium">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="mt-2"
                      placeholder="Votre message..."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" disabled={isSubmitting} className="w-full gold-gradient text-white hover:opacity-90">
                    <Mail className="w-5 h-5 mr-2" />
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="romantic-shadow border-0">
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-bold text-primary mb-4">
                    Informations de contact
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-inter font-medium">Email</p>
                        <a href="mailto:sophie.thomas@mariage2025.fr" className="text-gray-700 hover:text-primary">
                          sophie.thomas@mariage2025.fr
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-inter font-medium">Téléphone</p>
                        <a href="tel:+33612345678" className="text-gray-700 hover:text-primary">
                          06 12 34 56 78
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="romantic-shadow border-0">
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-bold text-primary mb-4">
                    Suivez-nous
                  </h3>
                  <div className="flex space-x-4">
                    <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/5">
                      <Instagram className="w-4 h-4 mr-2" />
                      Instagram
                    </Button>
                    <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/5">
                      <Facebook className="w-4 h-4 mr-2" />
                      Facebook
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Avis Page Component
const AvisPage = () => {
  const testimonials = [
    {
      name: "Emma & Julien",
      date: "Septembre 2024",
      rating: 5,
      text: "Un photographe exceptionnel ! Les photos de notre mariage sont absolument magnifiques. Chaque moment a été capturé avec une sensibilité artistique remarquable.",
      wedding: "Château de Versailles"
    },
    {
      name: "Camille & Alexandre",
      date: "Juin 2024",
      rating: 5,
      text: "Nous recommandons vivement ce photographe. Professionnel, discret et créatif. Nos invités ont également été conquis par sa gentillesse.",
      wedding: "Domaine de Chantilly"
    },
    {
      name: "Léa & Maxime",
      date: "Août 2024",
      rating: 5,
      text: "Des souvenirs immortalisés avec une qualité exceptionnelle. Le reportage photo raconte parfaitement l'histoire de notre journée.",
      wedding: "Villa Ephrussi de Rothschild"
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Avis de nos Couples
            </h1>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6"></div>
            <p className="font-inter text-lg text-gray-700">
              Découvrez les témoignages de couples que nous avons eu le plaisir d'accompagner
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-lift romantic-shadow border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="font-inter text-gray-700 italic mb-4">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t pt-4">
                    <h3 className="font-playfair font-bold text-primary">
                      {testimonial.name}
                    </h3>
                    <p className="font-inter text-sm text-gray-600">
                      {testimonial.wedding}
                    </p>
                    <p className="font-inter text-sm text-gray-500">
                      {testimonial.date}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Card className="romantic-shadow border-0 inline-block">
              <CardContent className="p-8">
                <Camera className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="font-playfair text-2xl font-bold text-primary mb-4">
                  Vous souhaitez nous faire confiance ?
                </h2>
                <p className="font-inter text-gray-700 mb-6">
                  Contactez-nous pour discuter de votre projet de mariage
                </p>
                <Button className="gold-gradient text-white hover:opacity-90">
                  <Mail className="w-5 h-5 mr-2" />
                  Demander un devis
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-primary/5 border-t border-primary/10">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center">
          <div className="mb-8">
            <h3 className="font-playfair text-2xl font-bold text-primary mb-4">
              Sophie & Thomas
            </h3>
            <p className="font-inter text-gray-700 mb-6">
              15 Juin 2025 • Château de Malmaison
            </p>
            <div className="flex justify-center space-x-4">
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                <Mail className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <div className="border-t border-primary/10 pt-8">
            <p className="font-inter text-sm text-gray-600">
              © 2025 Sophie & Thomas. Site créé avec amour pour notre mariage.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background font-inter">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/programme" element={<ProgrammePage />} />
            <Route path="/lieu" element={<LieuPage />} />
            <Route path="/rsvp" element={<RSVPPage />} />
            <Route path="/galerie-fiancailles" element={<GalleryPage title="Galerie Fiançailles" type="engagement" />} />
            <Route path="/galerie-mariage" element={<GalleryPage title="Galerie Mariage" type="wedding" />} />
            <Route path="/prestataires" element={<PrestatairesPage />} />
            <Route path="/cadeaux" element={<CadeauxPage />} />
            <Route path="/livre-or" element={<LivreOrPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/avis" element={<AvisPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

