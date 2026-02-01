
// Fix: Import React to resolve namespace issue for React.ReactNode
import React from 'react';

export interface ProjectConcept {
  name: string;
  palette: string[];
  vibe: string;
  description: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}
