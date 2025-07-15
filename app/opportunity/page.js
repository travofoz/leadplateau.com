"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function OpportunityPage() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const fetchOpportunities = useCallback(async () => {
    try {
      const params = new URLSearchParams({
        limit: '20',
        active: 'true',
      });
      
      if (selectedCategory !== 'all') {
        params.append('category', selectedCategory);
      }

      const response = await fetch(`/api/opportunities?${params}`);
      const data = await response.json();
      setOpportunities(data.opportunities || []);
    } catch (error) {
      console.error('Error fetching opportunities:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    fetchOpportunities();
  }, [fetchOpportunities]);

  const categories = [
    'all',
    'Lead Generation',
    'Technology',
    'Marketing',
    'Sales',
    'Partnership',
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-pulse">Loading opportunities...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/30 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Partner Opportunities
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover exclusive partnership opportunities to grow your business and expand your reach. 
              Join our network of successful partners and unlock new revenue streams.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="capitalize"
              >
                {category === 'all' ? 'All Categories' : category}
              </Button>
            ))}
          </motion.div>

          {/* Opportunities Grid */}
          {opportunities.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground text-lg">
                No opportunities available at the moment. Check back soon!
              </p>
              <Link href="/contact" className="mt-4 inline-block">
                <Button>Get Notified of New Opportunities</Button>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {opportunities.map((opportunity, index) => (
                <motion.div
                  key={opportunity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="secondary" className="mb-2">
                          {opportunity.category}
                        </Badge>
                        {opportunity.featured && (
                          <Badge variant="default">Featured</Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                      <CardDescription className="text-sm text-muted-foreground">
                        {opportunity.company}
                        {opportunity.location && ` • ${opportunity.location}`}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {opportunity.description}
                        </p>
                        
                        {opportunity.compensation && (
                          <div>
                            <p className="text-sm font-medium mb-1">Compensation:</p>
                            <p className="text-sm text-muted-foreground">
                              {opportunity.compensation}
                            </p>
                          </div>
                        )}
                        
                        {opportunity.requirements && (
                          <div>
                            <p className="text-sm font-medium mb-1">Requirements:</p>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {opportunity.requirements}
                            </p>
                          </div>
                        )}
                        
                        {opportunity.expiresAt && (
                          <p className="text-xs text-muted-foreground">
                            Expires: {formatDate(opportunity.expiresAt)}
                          </p>
                        )}
                        
                        <Link href="/contact" className="block">
                          <Button className="w-full" variant="outline">
                            Apply Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-12"
          >
            <Card className="max-w-3xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl">Ready to Partner With Us?</CardTitle>
                <CardDescription className="text-lg">
                  Don&apos;t see an opportunity that fits? Let&apos;s discuss how we can work together 
                  to create mutual value and drive growth for both our businesses.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/contact">
                  <Button size="lg" className="text-lg px-8 py-6">
                    Start the Conversation
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}