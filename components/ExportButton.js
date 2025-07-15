"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Download, FileText, Hash } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ExportButton({ filters = {}, disabled = false }) {
  const [isExporting, setIsExporting] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState(null);

  const handleExportClick = (format) => {
    setSelectedFormat(format);
    setShowConfirmDialog(true);
  };

  const handleConfirmExport = async () => {
    setIsExporting(true);
    setShowConfirmDialog(false);

    try {
      const params = new URLSearchParams({
        format: selectedFormat,
      });

      // Add filters to export params
      if (filters.reason && filters.reason !== 'all') {
        params.append('reason', filters.reason);
      }
      if (filters.email) {
        params.append('email', filters.email);
      }
      if (filters.startDate) {
        params.append('startDate', filters.startDate);
      }
      if (filters.endDate) {
        params.append('endDate', filters.endDate);
      }

      const response = await fetch(`/api/unsubscribes/export?${params}`);
      
      if (!response.ok) {
        throw new Error('Export failed');
      }

      // Get filename from response headers or generate one
      const contentDisposition = response.headers.get('content-disposition');
      let filename = 'unsubscribes_export.csv';
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="([^"]+)"/);
        if (match) filename = match[1];
      }

      // Create blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast.success(`Export completed: ${filename}`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export data. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const getFormatDescription = () => {
    if (selectedFormat === 'full') {
      return "This export contains raw email addresses and IP addresses. Use only for internal purposes and handle according to your data privacy policies.";
    } else {
      return "This export contains MD5 hashed emails (no IP addresses) and is safe for external sharing with partners or affiliates.";
    }
  };

  const getFormatTitle = () => {
    return selectedFormat === 'full' ? 'Export Full Data' : 'Export Hashed Data';
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            disabled={disabled || isExporting}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            {isExporting ? 'Exporting...' : 'Export Data'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem 
            onClick={() => handleExportClick('full')}
            className="gap-2"
          >
            <FileText className="h-4 w-4" />
            Full Data (Internal)
            <span className="text-xs text-muted-foreground ml-auto">CSV</span>
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => handleExportClick('hashed')}
            className="gap-2"
          >
            <Hash className="h-4 w-4" />
            Hashed for Sharing
            <span className="text-xs text-muted-foreground ml-auto">CSV</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{getFormatTitle()}</AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>{getFormatDescription()}</p>
              {selectedFormat === 'full' && (
                <p className="text-orange-600 font-medium text-sm">
                  ⚠️ This export contains sensitive personal data. Ensure compliance with your organization&apos;s data handling policies.
                </p>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmExport}
              className={selectedFormat === 'full' ? 'bg-orange-600 hover:bg-orange-700' : ''}
            >
              {selectedFormat === 'full' ? 'Export Full Data' : 'Export Hashed Data'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}