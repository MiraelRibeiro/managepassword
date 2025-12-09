export interface Password {
  id: string;
  title: string;
  username?: string;
  password: string;
  link?: string;
  category?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  isEncrypted: boolean;
  strength?: 'weak' | 'medium' | 'strong';
}

export interface PasswordFormData {
  title: string;
  username?: string;
  password: string;
  link?: string;
  category?: string;
  notes?: string;
}

export interface PasswordStrength {
  score: number;
  strength: 'weak' | 'medium' | 'strong';
  feedback: string[];
}