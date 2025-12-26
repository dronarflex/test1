import React from 'react';

export interface Message {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export enum SectionId {
  HOME = 'home',
  TECHNOLOGY = 'technology',
  SAFETY = 'safety',
  CONTACT = 'contact'
}