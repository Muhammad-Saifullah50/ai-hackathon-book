import React from 'react';
import { Fragment } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import { ArrowRightIcon, CodeIcon, RocketIcon, LapTimerIcon } from '@radix-ui/react-icons';

import { cn } from '../lib/utils';

// shadcn/ui components
const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";


const features = [
  {
    icon: <CodeIcon className="w-8 h-8 mb-4 text-indigo-400" />,
    title: 'AI-Powered Learning',
    description: 'Discover how AI is revolutionizing education, offering personalized learning paths and intelligent tutoring systems.',
  },
  {
    icon: <LapTimerIcon className="w-8 h-8 mb-4 text-purple-400" />,
    title: 'Modern Development Skills',
    description: 'Master AI-powered development tools, from code assistants to automated debugging and testing.',
  },
  {
    icon: <RocketIcon className="w-8 h-8 mb-4 text-pink-400" />,
    title: 'Future-Proof Your Career',
    description: 'Understand the new landscape of software development and the future-proof skills that will always matter.',
  },
];

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className="relative bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="relative z-10 container mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tighter mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            {siteConfig.title}
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          A new curriculum for learning computer science in the age of AI. This book is your guide to mastering the new tools, workflows, and mindsets required for the next generation of technology.
        </p>
        <div className="flex justify-center">
          <Link
            className="inline-flex items-center justify-center px-8 py-3 font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 transition-colors"
            to="/docs/intro">
            Start Reading
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageFeatures() {
  return (
    <section className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What You'll Learn</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Card key={idx} className="bg-gray-900/50 border-gray-700 hover:border-indigo-500 transition-all transform hover:scale-105">
              <CardHeader>
                {feature.icon}
                <CardTitle className="text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
    return (
        <section className="py-20 bg-gray-900">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Ready to Dive In?
                </h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
                    Start your journey to becoming an AI-powered developer today.
                </p>
                <Link
                    className="inline-flex items-center justify-center px-8 py-3 font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 border border-transparent rounded-md shadow-sm hover:opacity-90 transition-opacity"
                    to="/docs/intro">
                    Begin Your Journey
                    <RocketIcon className="ml-2 h-5 w-5" />
                </Link>
            </div>
        </section>
    )
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Home`}
      description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <FinalCta />
      </main>
    </Layout>
  );
}