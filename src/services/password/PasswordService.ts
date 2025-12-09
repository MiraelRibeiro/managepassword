import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where,
  Timestamp,
  getDoc
} from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Password, PasswordFormData } from '../../models/Password';
import { EncryptionService } from '../encryption/EncryptionService';

export class PasswordService {
  private encryptionService: EncryptionService;

  constructor() {
    this.encryptionService = new EncryptionService();
  }

  async createPassword(userId: string, data: PasswordFormData): Promise<string> {
    const encryptedPassword = this.encryptionService.encrypt(data.password);
    
    const passwordData: Omit<Password, 'id'> = {
      title: data.title,
      username: data.username,
      password: encryptedPassword,
      link: data.link,
      category: data.category || 'Outros',
      notes: data.notes,
      createdAt: new Date(),
      updatedAt: new Date(),
      userId,
      isEncrypted: true,
      strength: this.calculatePasswordStrength(data.password)
    };

    const docRef = await addDoc(
      collection(db, 'passwords'), 
      {
        ...passwordData,
        createdAt: Timestamp.fromDate(passwordData.createdAt),
        updatedAt: Timestamp.fromDate(passwordData.updatedAt)
      }
    );

    return docRef.id;
  }

  async getPasswords(userId: string): Promise<Password[]> {
    const q = query(
      collection(db, 'passwords'),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    const passwords: Password[] = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      passwords.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt.toDate(),
        password: data.isEncrypted ? 
          this.encryptionService.decrypt(data.password) : 
          data.password
      } as Password);
    });

    return passwords.sort((a, b) => 
      b.updatedAt.getTime() - a.updatedAt.getTime()
    );
  }

  async updatePassword(id: string, data: PasswordFormData): Promise<void> {
    const encryptedPassword = this.encryptionService.encrypt(data.password);
    
    await updateDoc(doc(db, 'passwords', id), {
      title: data.title,
      username: data.username,
      password: encryptedPassword,
      link: data.link,
      category: data.category,
      notes: data.notes,
      updatedAt: Timestamp.fromDate(new Date()),
      strength: this.calculatePasswordStrength(data.password)
    });
  }

  async deletePassword(id: string): Promise<void> {
    await deleteDoc(doc(db, 'passwords', id));
  }

  async getPasswordById(id: string): Promise<Password | null> {
    const docRef = await getDoc(doc(db, 'passwords', id));
    
    if (!docRef.exists()) {
      return null;
    }

    const data = docRef.data();
    return {
      id: docRef.id,
      ...data,
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate(),
      password: data.isEncrypted ? 
        this.encryptionService.decrypt(data.password) : 
        data.password
    } as Password;
  }

  private calculatePasswordStrength(password: string): 'weak' | 'medium' | 'strong' {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score <= 2) return 'weak';
    if (score <= 4) return 'medium';
    return 'strong';
  }
}