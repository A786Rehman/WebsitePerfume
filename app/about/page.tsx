import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const About = () => {
  return (
    <div>
      <section className="py-12 md:py-40 bg-secondary text-secondary-foreground ">
        <div className="container px-4 md:px-6 text-center">
        <h2 className="text-5xl font-bold mb-10">About Us</h2>
          <h2 className="text-3xl font-bold mb-4">Crafting Unforgettable Experiences</h2>
          <p className="text-lg max-w-3xl mx-auto mb-8">
            At Perfumebox, we believe in the power of scent to evoke memories and create lasting impressions. Discover
            our passion for exquisite fragrances.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 transition-all duration-300 hover:scale-105"
          >
            <Link href="/" prefetch={false}>
              Learn More
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default About