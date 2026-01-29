import { Helmet } from 'react-helmet-async';
import { Lock, FileText, UserCheck, AlertCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - LOL Esports Info</title>
      </Helmet>
      
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <span className="bg-primary/10 text-primary px-2 py-1 rounded">Legal</span>
            <span>Last Updated: January 15, 2026</span>
          </div>
          <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground leading-relaxed border-l-4 border-primary pl-4">
            Your privacy is important to us. It is LOL Esports Info's policy to respect your privacy regarding any information we may collect from you across our website.
          </p>
        </div>

        <div className="grid gap-12">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-primary" />
              1. Information We Collect
            </h2>
            <div className="prose dark:prose-invert max-w-none text-muted-foreground">
              <p className="mb-4">
                We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we're collecting it and how it will be used.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Log Data:</strong> When you visit our website, our servers may automatically log the standard data provided by your web browser. This data is considered "non-identifying information", as it does not personally identify you on its own.</li>
                <li><strong>Device Data:</strong> We may also collect data about the device you're using to access our website. This data may include the device type, operating system, unique device identifiers, settings, and geo-location data.</li>
                <li><strong>Personal Information:</strong> We may ask for personal information, such as your: Name, Email, Social media profiles (optional).</li>
              </ul>
            </div>
          </section>

          <Separator />

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <UserCheck className="w-6 h-6 text-primary" />
              2. How We Use Your Information
            </h2>
            <div className="prose dark:prose-invert max-w-none text-muted-foreground">
              <p className="mb-4">
                We may use a combination of identifying and non-identifying information to understand who our visitors are, how they use our services, and how we may improve their experience of our website in future.
              </p>
              <p>We use your personal information to:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Provide and maintain our Service</li>
                <li>Notify you about changes to our Service</li>
                <li>Allow you to participate in interactive features when you choose to do so</li>
                <li>Provide customer support</li>
                <li>Gather analysis or valuable information so that we can improve the Service</li>
                <li>Monitor the usage of the Service</li>
              </ul>
            </div>
          </section>

          <Separator />

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Lock className="w-6 h-6 text-primary" />
              3. Security of Your Data
            </h2>
            <div className="prose dark:prose-invert max-w-none text-muted-foreground">
              <p>
                The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
              </p>
              <p className="mt-4">
                We don't share any personally identifying information publicly or with third-parties, except when required to by law.
              </p>
            </div>
          </section>

          <Separator />

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-primary" />
              4. Children's Privacy
            </h2>
            <div className="prose dark:prose-invert max-w-none text-muted-foreground">
              <p>
                Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us.
              </p>
            </div>
          </section>

          <Separator />

          {/* Contact Section */}
          <section className="bg-muted p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-2">Have Questions?</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about our Privacy Policy, please contact us.
            </p>
            <a href="/contact" className="text-primary font-medium hover:underline">
              Contact Support &rarr;
            </a>
          </section>
        </div>
      </div>
    </>
  );
}
