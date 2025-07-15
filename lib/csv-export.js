import crypto from 'crypto';

export function hashEmail(email) {
  return crypto.createHash('md5').update(email.toLowerCase().trim()).digest('hex');
}

export function convertToCSV(data) {
  const csvContent = data.map(row => 
    row.map(field => {
      const stringField = String(field || '');
      if (stringField.includes(',') || stringField.includes('"') || stringField.includes('\n')) {
        return `"${stringField.replace(/"/g, '""')}"`;
      }
      return stringField;
    }).join(',')
  ).join('\n');
  
  return csvContent;
}

export function generateUnsubscribeCSV(data, format = 'full') {
  const headers = format === 'full' 
    ? ['Timestamp', 'Email', 'Reason', 'Custom Reason', 'IP Address', 'Source']
    : ['Timestamp', 'Email_Hash', 'Reason', 'Custom Reason', 'Source'];
    
  const rows = data.map(record => {
    const baseRow = [
      record.createdAt.toISOString(),
      format === 'full' ? record.email : hashEmail(record.email),
      record.reason,
      record.customReason || '',
    ];
    
    if (format === 'full') {
      baseRow.push(record.ipAddress || '', record.source || '');
    } else {
      baseRow.push(record.source || '');
    }
    
    return baseRow;
  });
  
  return convertToCSV([headers, ...rows]);
}

export function getCSVFilename(format = 'full') {
  const now = new Date();
  const timestamp = now.toISOString().slice(0, 16).replace(/[T:]/g, '_');
  const formatSuffix = format === 'full' ? 'full' : 'hashed';
  return `unsubscribes_${formatSuffix}_${timestamp}.csv`;
}