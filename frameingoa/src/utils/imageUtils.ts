import heic2any from 'heic2any';

/**
 * Convert HEIC/HEIF image to JPEG blob
 */
export async function convertHeicToJpeg(file: File): Promise<Blob> {
  try {
    const converted = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.95,
    });
    
    // heic2any can return a single blob or array of blobs
    if (Array.isArray(converted)) {
      return converted[0] as Blob;
    }
    return converted as Blob;
  } catch (error) {
    console.error('HEIC conversion failed:', error);
    throw new Error('Failed to convert HEIC image. Please try a different format.');
  }
}

/**
 * Check if file is HEIC/HEIF format
 */
export function isHeicFile(file: File): boolean {
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return (
    type === 'image/heic' ||
    type === 'image/heif' ||
    name.endsWith('.heic') ||
    name.endsWith('.heif')
  );
}

/**
 * Get image dimensions from a file
 */
export function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
      URL.revokeObjectURL(img.src);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

/**
 * Process uploaded file - convert HEIC if needed
 */
export async function processUploadedImage(file: File): Promise<{ src: string; width: number; height: number }> {
  let processedFile: File | Blob = file;
  
  // Convert HEIC to JPEG if needed
  if (isHeicFile(file)) {
    processedFile = await convertHeicToJpeg(file);
  }
  
  // Get dimensions
  const dimensions = await getImageDimensions(processedFile as File);
  
  // Create object URL
  const src = URL.createObjectURL(processedFile);
  
  return { src, ...dimensions };
}

/**
 * Validate file type
 */
export function isValidImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/heic', 'image/heif'];
  const validExtensions = ['.jpg', '.jpeg', '.png', '.heic', '.heif'];
  
  const typeValid = validTypes.includes(file.type.toLowerCase());
  const extValid = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
  
  return typeValid || extValid;
}

/**
 * Generate builder title based on stack/role
 */
export function generateBuilderTitle(stack: string): string {
  const normalizedStack = stack.toLowerCase().trim();
  
  const titleMap: Record<string, string[]> = {
    fullstack: ['The Full-Stack Shipper', 'End-to-End Builder', 'Code Alchemist'],
    frontend: ['Pixel Perfector', 'UI Craftsman', 'Frontend Wizard'],
    backend: ['Backend Beast', 'API Architect', 'Server Whisperer'],
    ai: ['AI Systems Alchemist', 'ML Engineer Extraordinaire', 'Neural Network Navigator'],
    ml: ['AI Systems Alchemist', 'ML Engineer Extraordinaire', 'Neural Network Navigator'],
    data: ['Data Dynamo', 'Analytics Ace', 'Insight Engineer'],
    devops: ['Infrastructure Whisperer', 'Deployment Dominator', 'Cloud Commander'],
    mobile: ['Mobile Maestro', 'App Artisan', 'Pocket-Sized Builder'],
    web3: ['Web3 Pioneer', 'Blockchain Builder', 'Decentralized Dreamer'],
    security: ['Security Sentinel', 'Cyber Guardian', 'Protocol Protector'],
    product: ['Product Hacker', 'Feature Finisher', 'User Champion'],
    design: ['Design Engineer', 'UX Alchemist', 'Visual Virtuoso'],
  };
  
  // Find matching category
  for (const [key, titles] of Object.entries(titleMap)) {
    if (normalizedStack.includes(key)) {
      return titles[Math.floor(Math.random() * titles.length)];
    }
  }
  
  // Default titles for unmatched stacks
  const defaultTitles = [
    'The Relentless Shipper',
    'Midnight Debugger',
    'Product Hacker',
    'Pixel-to-Production Builder',
    'Agent Architect',
    'Code Cowboy',
    'Bug Hunter Supreme',
    'Git Push Guru',
  ];
  
  return defaultTitles[Math.floor(Math.random() * defaultTitles.length)];
}
