"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';
import { UNSUBSCRIBE_REASONS } from '@/lib/unsubscribe-reasons';

const unsubscribeSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  reason: z.enum(UNSUBSCRIBE_REASONS, {
    required_error: 'Please select a reason for unsubscribing',
  }),
  customReason: z.string().max(500, 'Custom reason must be less than 500 characters').optional(),
  source: z.string().optional(),
});

function UnsubscribeFormContent({ isSubmitting, form, onSubmit, showCustomReason }) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address *</FormLabel>
              <FormControl>
                <Input placeholder="your.email@example.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Reason for Unsubscribing *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Please select a reason" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {UNSUBSCRIBE_REASONS.map((reason) => (
                    <SelectItem key={reason} value={reason}>
                      {reason}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {showCustomReason && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <FormField
              control={form.control}
              name="customReason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Please specify your reason</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Please tell us more about your reason for unsubscribing..."
                      className="min-h-[100px] resize-none"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </motion.div>
        )}

        <Button 
          type="submit" 
          className="w-full text-lg py-6" 
          disabled={isSubmitting}
          size="lg"
        >
          {isSubmitting ? 'Processing...' : 'Unsubscribe'}
        </Button>
      </form>
    </Form>
  );
}

export default function UnsubscribeForm({ className = '' }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm({
    resolver: zodResolver(unsubscribeSchema),
    defaultValues: {
      email: '',
      reason: '',
      customReason: '',
      source: 'website',
    },
  });

  const watchedReason = form.watch('reason');
  const showCustomReason = watchedReason === 'Other';

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/unsubscribes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
        toast.success('You have been successfully unsubscribed from our mailing list.');
        form.reset();
      } else {
        throw new Error('Failed to process unsubscribe request');
      }
    } catch (error) {
      console.error('Error submitting unsubscribe:', error);
      toast.error('Something went wrong. Please try again or contact support.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={className}
      >
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-green-600">Unsubscribed Successfully</CardTitle>
            <CardDescription className="text-lg">
              You have been removed from our mailing list. We&apos;re sorry to see you go!
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              If you change your mind, you can always resubscribe by signing up again on our website.
            </p>
            <Button 
              onClick={() => window.location.href = '/'} 
              variant="outline"
              className="mt-4"
            >
              Return to Homepage
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Unsubscribe from Our Mailing List</CardTitle>
          <CardDescription className="text-lg">
            We&apos;re sorry to see you go. Please let us know why you&apos;re unsubscribing so we can improve our service.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UnsubscribeFormContent 
            isSubmitting={isSubmitting}
            form={form}
            onSubmit={onSubmit}
            showCustomReason={showCustomReason}
          />
        </CardContent>
      </Card>
    </motion.div>
  );
}