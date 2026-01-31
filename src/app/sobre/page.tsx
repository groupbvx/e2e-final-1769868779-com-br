import { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';
import { Heart, Users, Target, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn more about ${siteConfig.name} and our mission to inspire and empower your lifestyle journey.`,
};

export default function AboutPage() {
  return (
    <div className="container py-8">
      <Breadcrumb items={[{ label: 'About Us' }]} />

      <header className="mb-12 max-w-3xl">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-xl text-secondary-600">
          We're passionate about helping you live your best life through thoughtful content, practical advice, and inspiring stories.
        </p>
      </header>

      {/* Mission */}
      <section className="mb-16">
        <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-secondary-700 max-w-3xl">
            At {siteConfig.name}, we believe everyone deserves access to quality lifestyle content that inspires positive change. Our mission is to curate and create content that helps you grow, thrive, and achieve your personal goals.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-8">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold mb-2">Authenticity</h3>
            <p className="text-secondary-600 text-sm">
              We share real stories and practical advice that makes a difference.
            </p>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-bold mb-2">Community</h3>
            <p className="text-secondary-600 text-sm">
              We foster a supportive community of like-minded individuals.
            </p>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-bold mb-2">Growth</h3>
            <p className="text-secondary-600 text-sm">
              We're committed to continuous learning and improvement.
            </p>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold mb-2">Quality</h3>
            <p className="text-secondary-600 text-sm">
              We maintain high standards in everything we publish.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-3xl">
        <h2 className="text-2xl font-bold mb-4">Our Story</h2>
        <div className="prose prose-lg text-secondary-700">
          <p>
            {siteConfig.name} was founded with a simple idea: create a space where people can find inspiration and practical guidance for living better lives.
          </p>
          <p>
            What started as a small passion project has grown into a thriving community of readers who share our enthusiasm for personal development, wellness, and mindful living.
          </p>
          <p>
            Today, we continue to grow and evolve, always staying true to our core mission of providing valuable content that helps our readers become the best versions of themselves.
          </p>
        </div>
      </section>
    </div>
  );
}
