import React from 'react';

export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  content: React.ReactNode;
  presenterNotes: string[];
}
