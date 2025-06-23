"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    totalContacts: 0,
    newContacts: 0,
    totalOpportunities: 0,
    activeOpportunities: 0,
  });
  const [recentContacts, setRecentContacts] = useState([]);
  const [recentOpportunities, setRecentOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch recent contacts
      const contactsResponse = await fetch('/api/contacts?limit=5');
      const contactsData = await contactsResponse.json();
      
      // Fetch recent opportunities
      const opportunitiesResponse = await fetch('/api/opportunities?limit=5');
      const opportunitiesData = await opportunitiesResponse.json();
      
      setRecentContacts(contactsData.contacts || []);
      setRecentOpportunities(opportunitiesData.opportunities || []);
      
      // Calculate stats
      setStats({
        totalContacts: contactsData.pagination?.total || 0,
        newContacts: contactsData.contacts?.filter(c => c.status === 'NEW').length || 0,
        totalOpportunities: opportunitiesData.pagination?.total || 0,
        activeOpportunities: opportunitiesData.opportunities?.filter(o => o.isActive).length || 0,
      });
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="animate-pulse">Loading dashboard data...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of your lead generation platform
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Contacts</CardDescription>
            <CardTitle className="text-3xl">{stats.totalContacts}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-green-600 dark:text-green-400">
              {stats.newContacts} new this week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>New Leads</CardDescription>
            <CardTitle className="text-3xl">{stats.newContacts}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Requiring attention
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Opportunities</CardDescription>
            <CardTitle className="text-3xl">{stats.totalOpportunities}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-blue-600 dark:text-blue-400">
              {stats.activeOpportunities} active
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Active Opportunities</CardDescription>
            <CardTitle className="text-3xl">{stats.activeOpportunities}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Available for partners
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Contacts */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Recent Contacts</CardTitle>
              <Link href="/dashboard/contacts">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
            <CardDescription>Latest leads from your contact form</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentContacts.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No contacts yet</p>
            ) : (
              recentContacts.map((contact) => (
                <div key={contact.id} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{contact.email}</p>
                    {contact.company && (
                      <p className="text-xs text-gray-500">{contact.company}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <Badge variant={contact.status === 'NEW' ? 'default' : 'secondary'}>
                      {contact.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(contact.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Opportunities */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Recent Opportunities</CardTitle>
              <Link href="/dashboard/opportunities">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
            <CardDescription>Latest partner opportunities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentOpportunities.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No opportunities yet</p>
            ) : (
              recentOpportunities.map((opportunity) => (
                <div key={opportunity.id} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{opportunity.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{opportunity.company}</p>
                    <p className="text-xs text-gray-500">{opportunity.category}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex gap-1">
                      {opportunity.featured && (
                        <Badge variant="default" className="text-xs">Featured</Badge>
                      )}
                      <Badge variant={opportunity.isActive ? 'default' : 'secondary'} className="text-xs">
                        {opportunity.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(opportunity.createdAt)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/dashboard/opportunities?action=create">
              <Button className="w-full" variant="outline">
                ➕ Add New Opportunity
              </Button>
            </Link>
            <Link href="/dashboard/contacts?status=NEW">
              <Button className="w-full" variant="outline">
                📋 Review New Leads
              </Button>
            </Link>
            <Link href="/opportunity" target="_blank">
              <Button className="w-full" variant="outline">
                🌐 View Public Site
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}