"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import ExportButton from '@/components/ExportButton';
import { UNSUBSCRIBE_REASONS } from '@/lib/unsubscribe-reasons';

export default function UnsubscribesManagement() {
  const [unsubscribes, setUnsubscribes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [filters, setFilters] = useState({
    reason: 'all',
    email: '',
    startDate: '',
    endDate: '',
  });
  const [expandedRow, setExpandedRow] = useState(null);

  const fetchUnsubscribes = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
      });
      
      if (filters.reason && filters.reason !== 'all') params.append('reason', filters.reason);
      if (filters.email) params.append('email', filters.email);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      
      const response = await fetch(`/api/unsubscribes?${params}`);
      const data = await response.json();
      
      setUnsubscribes(data.unsubscribes || []);
      setTotalPages(data.pagination?.pages || 1);
      setTotalCount(data.pagination?.total || 0);
    } catch (error) {
      console.error('Error fetching unsubscribes:', error);
      toast.error('Failed to load unsubscribe data');
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchUnsubscribes();
  }, [fetchUnsubscribes]);

  const deleteUnsubscribe = async (id) => {
    if (!confirm('Are you sure you want to delete this unsubscribe record?')) {
      return;
    }

    try {
      const response = await fetch(`/api/unsubscribes/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast.success('Unsubscribe record deleted');
        fetchUnsubscribes();
      } else {
        throw new Error('Failed to delete record');
      }
    } catch (error) {
      console.error('Error deleting unsubscribe:', error);
      toast.error('Failed to delete unsubscribe record');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getReasonColor = (reason) => {
    const colors = {
      'No longer interested in the service': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Too many emails': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Content not relevant': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Found a better alternative': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Email frequency too high': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Privacy concerns': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Never signed up for this': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Temporary break from marketing emails': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Other': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
    };
    return colors[reason] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  const clearFilters = () => {
    setFilters({
      reason: 'all',
      email: '',
      startDate: '',
      endDate: '',
    });
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Unsubscribe Management</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track and analyze email unsubscribe requests
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Unsubscribes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {unsubscribes.filter(u => 
                new Date(u.createdAt).getMonth() === new Date().getMonth()
              ).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Top Reason</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">
              {unsubscribes.length > 0 ? 'Too many emails' : 'N/A'}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Export</CardTitle>
          </CardHeader>
          <CardContent>
            <ExportButton filters={filters} disabled={loading || totalCount === 0} />
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <Label htmlFor="email">Email Search</Label>
              <Input
                id="email"
                placeholder="Search by email..."
                value={filters.email}
                onChange={(e) => setFilters(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            
            <div>
              <Label htmlFor="reason">Reason</Label>
              <Select value={filters.reason} onValueChange={(value) => setFilters(prev => ({ ...prev, reason: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All reasons</SelectItem>
                  {UNSUBSCRIBE_REASONS.map((reason) => (
                    <SelectItem key={reason} value={reason}>
                      {reason}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
              />
            </div>

            <div className="flex items-end">
              <Button onClick={clearFilters} variant="outline">
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Unsubscribes Table */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Unsubscribe Records ({unsubscribes.length})</CardTitle>
              <CardDescription>Click on a record to view full details</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading unsubscribe data...</div>
          ) : unsubscribes.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No unsubscribe records found matching your criteria
            </div>
          ) : (
            <div className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {unsubscribes.map((record) => (
                    <React.Fragment key={record.id}>
                      <TableRow 
                        className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                        onClick={() => setExpandedRow(expandedRow === record.id ? null : record.id)}
                      >
                        <TableCell>{formatDate(record.createdAt)}</TableCell>
                        <TableCell className="font-medium">{record.email}</TableCell>
                        <TableCell>
                          <Badge className={getReasonColor(record.reason)}>
                            {record.reason}
                          </Badge>
                        </TableCell>
                        <TableCell>{record.ipAddress || '-'}</TableCell>
                        <TableCell>{record.source || 'website'}</TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteUnsubscribe(record.id);
                            }}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                      
                      {expandedRow === record.id && (
                        <TableRow>
                          <TableCell colSpan={6}>
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold mb-2">Record Details</h4>
                                  <div className="space-y-1 text-sm">
                                    <p><strong>Email:</strong> {record.email}</p>
                                    <p><strong>Reason:</strong> {record.reason}</p>
                                    <p><strong>IP Address:</strong> {record.ipAddress || 'Not captured'}</p>
                                    <p><strong>Source:</strong> {record.source || 'website'}</p>
                                    <p><strong>User Agent:</strong> {record.userAgent ? record.userAgent.substring(0, 60) + '...' : 'Not captured'}</p>
                                  </div>
                                </div>
                                {record.customReason && (
                                  <div>
                                    <h4 className="font-semibold mb-2">Custom Reason</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                                      {record.customReason}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  
                  <span className="flex items-center px-3 text-sm">
                    Page {currentPage} of {totalPages}
                  </span>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}