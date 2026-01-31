import { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `Terms of Use for ${siteConfig.name}. Read our terms and conditions for using our website.`,
};

export default function TermsPage() {
  return (
    <div className="container py-8">
      <Breadcrumb items={[{ label: 'Terms of Use' }]} />

      <article className="max-w-3xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Terms of Use</h1>
          <p className="text-secondary-600">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </header>

        <div className="prose prose-lg max-w-none">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using {siteConfig.name}, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website.
          </p>

          <h2>2. Use of Content</h2>
          <p>
            All content on this website, including text, images, graphics, and other materials, is protected by copyright and other intellectual property laws. You may:
          </p>
          <ul>
            <li>View and read content for personal, non-commercial use</li>
            <li>Share links to our content on social media</li>
            <li>Quote brief excerpts with proper attribution</li>
          </ul>
          <p>You may not:</p>
          <ul>
            <li>Reproduce, distribute, or republish content without permission</li>
            <li>Modify or create derivative works from our content</li>
            <li>Use content for commercial purposes without authorization</li>
          </ul>

          <h2>3. User Conduct</h2>
          <p>When using our website, you agree to:</p>
          <ul>
            <li>Use the website lawfully and respectfully</li>
            <li>Not attempt to interfere with or disrupt the website's functionality</li>
            <li>Not collect or harvest user data without consent</li>
            <li>Not use automated systems to access the website without permission</li>
          </ul>

          <h2>4. Disclaimer</h2>
          <p>
            The content on this website is provided for informational purposes only. We make no warranties or representations about the accuracy, reliability, or completeness of the content. Always consult with qualified professionals for specific advice.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            {siteConfig.name} and its operators shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of this website or reliance on its content.
          </p>

          <h2>6. External Links</h2>
          <p>
            Our website may contain links to external websites. We are not responsible for the content, privacy policies, or practices of these third-party sites.
          </p>

          <h2>7. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Continued use of the website after changes constitutes acceptance of the new terms.
          </p>

          <h2>8. Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with applicable laws. Any disputes shall be subject to the exclusive jurisdiction of the competent courts.
          </p>

          <h2>9. Contact</h2>
          <p>
            For questions about these Terms of Use, please contact us at contact@{siteConfig.url.replace('https://', '')}.
          </p>
        </div>
      </article>
    </div>
  );
}
