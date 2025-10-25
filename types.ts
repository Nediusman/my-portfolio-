import React from 'react';

export interface Skill {
  name: string;
  // FIX: Correctly type icon to accept a className prop for React.cloneElement
  icon: React.ReactElement<{ className?: string }>;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  // FIX: Correctly type icon to accept a className prop for React.cloneElement
  icon: React.ReactElement<{ className?: string }>;
}