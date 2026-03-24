import Link from "next/link"

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  CheckCircle, 
  ArrowRight, 
  Users, 
  Activity, 
  Calendar,
  BarChart3,
  Shield,
  Zap,
  Star,
  ChevronRight
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">KineTrack</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
              <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="rounded-xl">Sign In</Button>
              <Button className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">Get Started</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 bg-emerald-100 text-emerald-800 hover:bg-emerald-200">
                <Zap className="h-3 w-3 mr-1" />
                AI-Powered Recovery Tracking
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                Transform Physical Therapy with
                <span className="gradient-text ml-2">Smart Recovery</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                The modern platform for physiotherapists and patients to track progress, 
                manage exercise programs, and achieve faster recovery outcomes.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] h-12 px-8 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" className="h-12 px-8 text-lg rounded-xl">
                Book Demo
              </Button>
            </div>

            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>14-day free trial</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                    <BarChart3 className="h-10 w-10 text-white" />
                  </div>
                  <p className="text-primary font-semibold">Interactive Dashboard Preview</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-100 rounded-3xl flex items-center justify-center shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-800">87%</div>
                <div className="text-xs text-emerald-600">Adherence Rate</div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-100 rounded-3xl flex items-center justify-center shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-800">2.5x</div>
                <div className="text-xs text-blue-600">Faster Recovery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-8 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold tracking-tight">Powerful Features for Modern Therapy</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to manage patients, track progress, and deliver exceptional care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Patient Management</h3>
            <p className="text-muted-foreground leading-relaxed">
              Comprehensive patient profiles with medical history, progress tracking, and secure communication.
            </p>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Activity className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Exercise Programs</h3>
            <p className="text-muted-foreground leading-relaxed">
              Create personalized exercise programs with video demonstrations and automatic progress tracking.
            </p>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Analytics Dashboard</h3>
            <p className="text-muted-foreground leading-relaxed">
              Real-time insights into patient progress, adherence rates, and treatment effectiveness.
            </p>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Calendar className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Smart Scheduling</h3>
            <p className="text-muted-foreground leading-relaxed">
              Automated appointment scheduling with reminders and availability management.
            </p>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Shield className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">HIPAA Compliant</h3>
            <p className="text-muted-foreground leading-relaxed">
              Enterprise-grade security with end-to-end encryption and HIPAA compliance.
            </p>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:shadow-2xl transition-all duration-300">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Zap className="h-8 w-8 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">AI Insights</h3>
            <p className="text-muted-foreground leading-relaxed">
              Machine learning algorithms that predict recovery timelines and optimize treatment plans.
            </p>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-8 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold tracking-tight">How KineTrack Works</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get started in minutes and transform your therapy practice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto text-white text-2xl font-bold shadow-lg">
              1
            </div>
            <h3 className="text-2xl font-semibold">Sign Up</h3>
            <p className="text-muted-foreground leading-relaxed">
              Create your account in less than 2 minutes. No credit card required for the free trial.
            </p>
          </div>

          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto text-white text-2xl font-bold shadow-lg">
              2
            </div>
            <h3 className="text-2xl font-semibold">Onboard Patients</h3>
            <p className="text-muted-foreground leading-relaxed">
              Import existing patients or add new ones. Set up their profiles and treatment plans.
            </p>
          </div>

          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto text-white text-2xl font-bold shadow-lg">
              3
            </div>
            <h3 className="text-2xl font-semibold">Track Progress</h3>
            <p className="text-muted-foreground leading-relaxed">
              Monitor patient adherence, track pain levels, and adjust treatment plans in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container mx-auto px-8 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold tracking-tight">Trusted by Therapists Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See what healthcare professionals are saying about KineTrack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8">
            <div className="flex items-center space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              "KineTrack has revolutionized how I manage my patients. The adherence tracking alone has improved outcomes by 40%."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-muted rounded-xl"></div>
              <div>
                <p className="font-semibold">Dr. Sarah Johnson</p>
                <p className="text-sm text-muted-foreground">Physical Therapist</p>
              </div>
            </div>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8">
            <div className="flex items-center space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              "The analytics dashboard gives me insights I never had before. I can now prove the value of my therapy services."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-muted rounded-xl"></div>
              <div>
                <p className="font-semibold">Michael Chen</p>
                <p className="text-sm text-muted-foreground">Sports Medicine</p>
              </div>
            </div>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8">
            <div className="flex items-center space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              "My patients love the exercise videos and progress tracking. It's like having a therapist in their pocket."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-muted rounded-xl"></div>
              <div>
                <p className="font-semibold">Emily Rodriguez</p>
                <p className="text-sm text-muted-foreground">Orthopedic Specialist</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container mx-auto px-8 py-20">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold tracking-tight">Simple, Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan for your practice. Start free, upgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl">Starter</CardTitle>
              <CardDescription>Perfect for individual therapists</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Up to 20 patients</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Basic analytics</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Email support</span>
              </div>
              <Button className="w-full h-12 rounded-xl mt-6">
                Start Free Trial
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8 border-2 border-primary shadow-2xl relative">
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 bg-emerald-100 text-emerald-800 hover:bg-emerald-200">
              Most Popular
            </Badge>
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl">Professional</CardTitle>
              <CardDescription>For growing practices</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$149</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Up to 100 patients</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Advanced analytics</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Priority support</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Custom exercise programs</span>
              </div>
              <Button className="w-full h-12 rounded-xl mt-6 inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                Start Free Trial
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-8">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl">Enterprise</CardTitle>
              <CardDescription>For large clinics</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">Custom</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Unlimited patients</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Custom analytics</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Dedicated support</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>API access</span>
              </div>
              <Button variant="outline" className="w-full h-12 rounded-xl mt-6">
                Contact Sales
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-8 py-20">
        <Card className="rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 p-16 text-center bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl font-bold tracking-tight">
              Ready to Transform Your Therapy Practice?
            </h2>
            <p className="text-xl text-primary-100 leading-relaxed">
              Join thousands of healthcare professionals who trust KineTrack to deliver better patient outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-white text-primary hover:bg-white/90 h-12 px-8 text-lg hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" className="h-12 px-8 text-lg rounded-xl border-white text-white hover:bg-white hover:text-primary">
                Schedule Demo
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-primary/80">
                  <Activity className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold">KineTrack</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Modern physical therapy management platform for better patient outcomes.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Features</p>
                <p>Pricing</p>
                <p>Security</p>
                <p>API</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>About</p>
                <p>Blog</p>
                <p>Careers</p>
                <p>Contact</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Legal</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Privacy</p>
                <p>Terms</p>
                <p>HIPAA</p>
                <p>Compliance</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border/50 mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 KineTrack. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
