import { Helmet } from 'react-helmet-async';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us - LOL Esports Info</title>
      </Helmet>
      
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions, suggestions, or just want to talk about the latest patch? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Email Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">For general inquiries:</p>
                <a href="mailto:hello@lolesports-info.com" className="text-primary hover:underline font-medium">
                  hello@lolesports-info.com
                </a>
                <p className="text-muted-foreground mt-4 mb-2">For support:</p>
                <a href="mailto:support@lolesports-info.com" className="text-primary hover:underline font-medium">
                  support@lolesports-info.com
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Social Media
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-muted-foreground">Follow us for the latest updates:</p>
                <div className="flex flex-col gap-2">
                  <a href="#" className="flex items-center gap-2 hover:text-primary transition-colors">
                    Twitter / X
                  </a>
                  <a href="#" className="flex items-center gap-2 hover:text-primary transition-colors">
                    Discord Community
                  </a>
                  <a href="#" className="flex items-center gap-2 hover:text-primary transition-colors">
                    Instagram
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">Name</label>
                      <Input id="name" placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email</label>
                      <Input id="email" type="email" placeholder="your@email.com" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                    <Input id="subject" placeholder="What is this about?" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us more..." 
                      className="min-h-[150px]"
                    />
                  </div>

                  <Button type="submit" className="w-full md:w-auto">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">How often is the data updated?</h3>
              <p className="text-muted-foreground">
                We strive to update match results and standings within minutes of games concluding. Player statistics are updated daily.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Can I contribute to the site?</h3>
              <p className="text-muted-foreground">
                Yes! We are always looking for passionate volunteers. Please email us with the subject "Volunteer Application".
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Is this site official?</h3>
              <p className="text-muted-foreground">
                No, we are an unofficial fan site. All official game assets belong to Riot Games.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Do you have an API?</h3>
              <p className="text-muted-foreground">
                Currently we do not offer a public API, but we are planning to release one in late 2026.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
