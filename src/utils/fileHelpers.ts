/**
 * Formats file size in bytes to human readable string.
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Validates file type and size. Default is 20MB max.
 */
export function validateFile(
  file: File,
  maxSizeInMb = 20,
  allowedExtensions = ['pdf', 'docx', 'doc', 'txt']
): { isValid: boolean; error?: string } {
  const extension = file.name.split('.').pop()?.toLowerCase();
  
  if (!extension || !allowedExtensions.includes(extension)) {
    return {
      isValid: false,
      error: `Unsupported file format. Only ${allowedExtensions.join(', ').toUpperCase()} files are allowed.`,
    };
  }

  const maxSizeInBytes = maxSizeInMb * 1024 * 1024;
  if (file.size > maxSizeInBytes) {
    return {
      isValid: false,
      error: `File size exceeds the limit of ${maxSizeInMb}MB.`,
    };
  }

  return { isValid: true };
}
