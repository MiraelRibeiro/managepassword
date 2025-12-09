import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  UserCredential
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { User, LoginCredentials, RegisterData } from '../../models/User';
import { TwoFactorService } from './TwoFactorService';

export class AuthService {
  private twoFactorService: TwoFactorService;

  constructor() {
    this.twoFactorService = new TwoFactorService();
  }

  async register(data: RegisterData): Promise<UserCredential> {
    if (data.password !== data.confirmPassword) {
      throw new Error('As senhas não coincidem');
    }

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    // Create user profile in Firestore
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      uid: userCredential.user.uid,
      email: data.email,
      displayName: data.displayName || '',
      twoFactorEnabled: false,
      createdAt: new Date(),
      lastLogin: new Date()
    });

    // Update auth profile
    if (data.displayName) {
      await updateProfile(userCredential.user, {
        displayName: data.displayName
      });
    }

    return userCredential;
  }

  async login(credentials: LoginCredentials): Promise<{ user: User; requires2FA: boolean }> {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      credentials.email,
      credentials.password
    );

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
    const userData = userDoc.data() as User;

    // Update last login
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      ...userData,
      lastLogin: new Date()
    }, { merge: true });

    return {
      user: userData,
      requires2FA: userData.twoFactorEnabled
    };
  }

  async logout(): Promise<void> {
    await signOut(auth);
  }

  async enableTwoFactor(userId: string): Promise<{ secret: string; qrCodeUrl: string }> {
    const secret = this.twoFactorService.generateSecret();
    const qrCodeUrl = this.twoFactorService.generateQRCode(secret, userId);
    
    await setDoc(doc(db, 'users', userId), {
      twoFactorEnabled: true,
      twoFactorSecret: secret
    }, { merge: true });

    return { secret, qrCodeUrl };
  }

  async verifyTwoFactor(userId: string, token: string): Promise<boolean> {
    const userDoc = await getDoc(doc(db, 'users', userId));
    const userData = userDoc.data() as User;
    
    if (!userData.twoFactorSecret) {
      throw new Error('2FA não está configurado');
    }

    return this.twoFactorService.verifyToken(userData.twoFactorSecret, token);
  }

  async resetPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, email);
  }
}