import { Helmet } from 'react-helmet-async';
import { Shield, Settings, Info, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Cookies() {
  return (
    <>
      <Helmet>
        <title>Cookie Policy & Preferences - LOL Esports Info</title>
      </Helmet>
      
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-6">Cookie Policy & Preferences</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We value your privacy. This policy explains what cookies are, how we use them, and how you can manage your preferences. 
            We believe in transparency and giving you control over your data.
          </p>
        </div>

        <div className="space-y-8">
          {/* What are cookies */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Info className="w-6 h-6 text-primary" />
              What Are Cookies?
            </h2>
            <div className="prose dark:prose-invert max-w-none">
              <p>
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. 
                They are widely used to make websites work more efficiently and to provide information to the owners of the site.
              </p>
            </div>
          </section>

          {/* Cookie Preferences Manager */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Settings className="w-6 h-6 text-primary" />
              Manage Preferences
            </h2>
            
            <div className="grid gap-6">
              {/* Essential Cookies */}
              <Card className="border-l-4 border-l-primary">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <CardTitle className="text-lg font-semibold">Strictly Necessary Cookies</CardTitle>
                    <CardDescription>
                      These cookies are essential for you to browse the website and use its features, such as accessing secure areas of the site.
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    <Check className="w-4 h-4" />
                    Always Active
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                    <li>Session ID management</li>
                    <li>Security tokens</li>
                    <li>Preference storage (like these cookie settings)</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Performance Cookies */}
              <Card>
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <CardTitle className="text-lg font-semibold">Performance & Analytics</CardTitle>
                    <CardDescription>
                      These cookies collect information about how you use our website, like which pages you visited and which links you clicked on.
                    </CardDescription>
                  </div>
                  <Switch defaultChecked />
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                    <li>Google Analytics</li>
                    <li>Page load speed monitoring</li>
                    <li>Error reporting</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Functional Cookies */}
              <Card>
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <CardTitle className="text-lg font-semibold">Functional Cookies</CardTitle>
                    <CardDescription>
                      These cookies allow the website to remember choices you make (such as your user name, language or the region you are in).
                    </CardDescription>
                  </div>
                  <Switch />
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                    <li>Language preferences</li>
                    <li>Theme settings (Dark/Light mode)</li>
                    <li>Recently viewed teams</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end gap-4 mt-8 pt-6 border-t">
              <Button variant="outline">Reset All</Button>
              <Button>Save Preferences</Button>
            </div>
          </section>

          {/* Additional Info */}
          <section className="bg-muted/50 p-6 rounded-lg">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Your Privacy Matters
            </h3>
            <p className="text-sm text-muted-foreground">
              We are committed to protecting your data. We do not sell your personal information to third parties. 
              For more details, please review our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
