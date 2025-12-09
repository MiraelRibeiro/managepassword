import { Platform } from 'react-native';

// App Information
export const APP_INFO = {
  NAME: 'Password Manager',
  VERSION: '1.0.0',
  BUILD: '1',
  BUNDLE_ID: 'com.passwordmanager.app',
  STORE_URL: {
    ios: 'https://apps.apple.com/app/id',
    android: 'https://play.google.com/store/apps/details?id=',
  },
};

// Firebase Configuration Keys
export const FIREBASE_CONFIG_KEYS = {
  API_KEY: 'YOUR_API_KEY',
  AUTH_DOMAIN: 'YOUR_AUTH_DOMAIN',
  PROJECT_ID: 'YOUR_PROJECT_ID',
  STORAGE_BUCKET: 'YOUR_STORAGE_BUCKET',
  MESSAGING_SENDER_ID: 'YOUR_MESSAGING_SENDER_ID',
  APP_ID: 'YOUR_APP_ID',
  MEASUREMENT_ID: 'YOUR_MEASUREMENT_ID',
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_SESSION: '@PasswordManager:user_session',
  APP_SETTINGS: '@PasswordManager:app_settings',
  BIOMETRIC_ENABLED: '@PasswordManager:biometric_enabled',
  THEME_MODE: '@PasswordManager:theme_mode',
  LAST_SYNC: '@PasswordManager:last_sync',
  ENCRYPTION_KEY: '@PasswordManager:encryption_key',
  TWO_FACTOR_SECRET: '@PasswordManager:two_factor_secret',
  PIN_CODE: '@PasswordManager:pin_code',
  REMEMBER_ME: '@PasswordManager:remember_me',
};

// Collection Names
export const FIRESTORE_COLLECTIONS = {
  USERS: 'users',
  PASSWORDS: 'passwords',
  BACKUPS: 'backups',
  ACTIVITY_LOGS: 'activity_logs',
  SETTINGS: 'settings',
  CATEGORIES: 'categories',
  SHARED_PASSWORDS: 'shared_passwords',
};

// Password Categories
export const PASSWORD_CATEGORIES = {
  SOCIAL: 'Social',
  WORK: 'Trabalho',
  FINANCIAL: 'Financeiro',
  EMAIL: 'Email',
  SHOPPING: 'Compras',
  ENTERTAINMENT: 'Entretenimento',
  EDUCATION: 'Educação',
  HEALTH: 'Saúde',
  GOVERNMENT: 'Governo',
  OTHER: 'Outros',
};

// Default categories list
export const DEFAULT_CATEGORIES = [
  { id: 'social', name: 'Social', icon: 'people', color: '#4285F4' },
  { id: 'work', name: 'Trabalho', icon: 'briefcase', color: '#34A853' },
  { id: 'financial', name: 'Financeiro', icon: 'cash', color: '#FBBC05' },
  { id: 'email', name: 'Email', icon: 'mail', color: '#EA4335' },
  { id: 'shopping', name: 'Compras', icon: 'cart', color: '#9C27B0' },
  { id: 'entertainment', name: 'Entretenimento', icon: 'film', color: '#FF9800' },
  { id: 'education', name: 'Educação', icon: 'school', color: '#009688' },
  { id: 'health', name: 'Saúde', icon: 'medkit', color: '#E91E63' },
  { id: 'government', name: 'Governo', icon: 'business', color: '#3F51B5' },
  { id: 'other', name: 'Outros', icon: 'folder', color: '#607D8B' },
];

// Password Strength Levels
export const PASSWORD_STRENGTH = {
  WEAK: {
    level: 'weak',
    minScore: 0,
    maxScore: 2,
    color: '#FF4444',
    label: 'Fraca',
    description: 'Fácil de adivinhar',
  },
  MEDIUM: {
    level: 'medium',
    minScore: 3,
    maxScore: 4,
    color: '#FFBB33',
    label: 'Média',
    description: 'Pode ser melhorada',
  },
  STRONG: {
    level: 'strong',
    minScore: 5,
    maxScore: 6,
    color: '#00C851',
    label: 'Forte',
    description: 'Muito segura',
  },
};

// Encryption Constants
export const ENCRYPTION = {
  ALGORITHM: 'AES-GCM',
  KEY_SIZE: 256,
  IV_SIZE: 12,
  SALT_SIZE: 16,
  ITERATIONS: 100000,
};

// Two-Factor Authentication
export const TWO_FACTOR = {
  ISSUER: 'Password Manager',
  DIGITS: 6,
  PERIOD: 30,
  ALGORITHM: 'SHA1',
  WINDOW: 1,
};

// App Settings Defaults
export const DEFAULT_SETTINGS = {
  THEME: 'light',
  LANGUAGE: 'pt-BR',
  AUTO_LOCK: 5, // minutes
  BIOMETRIC_AUTH: false,
  CLOUD_SYNC: true,
  BACKUP_FREQUENCY: 'daily',
  PASSWORD_GENERATOR: {
    LENGTH: 12,
    UPPERCASE: true,
    LOWERCASE: true,
    NUMBERS: true,
    SYMBOLS: true,
  },
  SECURITY: {
    CLEAR_CLIPBOARD: 30, // seconds
    PASSWORD_HISTORY: 10,
    FAILED_ATTEMPTS: 5,
    SESSION_TIMEOUT: 15, // minutes
  },
};

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD: {
    MIN_LENGTH: 6,
    MAX_LENGTH: 100,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBER: true,
    REQUIRE_SYMBOL: false,
  },
  URL: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 50,
    ALLOWED_CHARS: /^[a-zA-Z0-9._-]+$/,
  },
};

// Error Messages
export const ERROR_MESSAGES = {
  // Auth Errors
  AUTH: {
    INVALID_CREDENTIALS: 'Email ou senha inválidos',
    EMAIL_ALREADY_IN_USE: 'Este email já está em uso',
    USER_NOT_FOUND: 'Usuário não encontrado',
    WEAK_PASSWORD: 'A senha é muito fraca',
    NETWORK_ERROR: 'Erro de conexão. Verifique sua internet',
    TOO_MANY_REQUESTS: 'Muitas tentativas. Tente novamente mais tarde',
    INVALID_EMAIL: 'Email inválido',
    USER_DISABLED: 'Esta conta foi desativada',
    OPERATION_NOT_ALLOWED: 'Operação não permitida',
    EXPIRED_ACTION_CODE: 'Código expirado',
    INVALID_ACTION_CODE: 'Código inválido',
  },
  
  // Password Errors
  PASSWORD: {
    REQUIRED: 'Senha é obrigatória',
    TOO_SHORT: `A senha deve ter no mínimo ${VALIDATION_RULES.PASSWORD.MIN_LENGTH} caracteres`,
    TOO_LONG: `A senha deve ter no máximo ${VALIDATION_RULES.PASSWORD.MAX_LENGTH} caracteres`,
    NO_UPPERCASE: 'A senha deve conter pelo menos uma letra maiúscula',
    NO_LOWERCASE: 'A senha deve conter pelo menos uma letra minúscula',
    NO_NUMBER: 'A senha deve conter pelo menos um número',
    NO_SYMBOL: 'A senha deve conter pelo menos um símbolo',
  },
  
  // General Errors
  GENERAL: {
    REQUIRED: 'Este campo é obrigatório',
    INVALID: 'Valor inválido',
    NETWORK: 'Erro de rede. Verifique sua conexão',
    UNEXPECTED: 'Ocorreu um erro inesperado',
    PERMISSION_DENIED: 'Permissão negada',
    NOT_FOUND: 'Recurso não encontrado',
    ALREADY_EXISTS: 'Já existe um registro com esses dados',
  },
  
  // Two-Factor Errors
  TWO_FACTOR: {
    INVALID_TOKEN: 'Código inválido',
    EXPIRED_TOKEN: 'Código expirado',
    SETUP_REQUIRED: '2FA não configurado',
    NETWORK_ERROR: 'Erro ao verificar código',
  },
};

// Success Messages
export const SUCCESS_MESSAGES = {
  PASSWORD: {
    CREATED: 'Senha criada com sucesso',
    UPDATED: 'Senha atualizada com sucesso',
    DELETED: 'Senha excluída com sucesso',
    COPIED: 'Senha copiada para a área de transferência',
  },
  AUTH: {
    LOGIN: 'Login realizado com sucesso',
    LOGOUT: 'Logout realizado com sucesso',
    REGISTER: 'Conta criada com sucesso',
    PASSWORD_RESET: 'Email de recuperação enviado',
    TWO_FACTOR_ENABLED: 'Autenticação de dois fatores ativada',
    TWO_FACTOR_DISABLED: 'Autenticação de dois fatores desativada',
  },
  SETTINGS: {
    UPDATED: 'Configurações atualizadas',
    BACKUP_CREATED: 'Backup criado com sucesso',
    BACKUP_RESTORED: 'Backup restaurado com sucesso',
  },
};

// Navigation Routes
export const ROUTES = {
  // Auth Stack
  AUTH: {
    LOGIN: 'Login',
    REGISTER: 'Register',
    FORGOT_PASSWORD: 'ForgotPassword',
    TWO_FACTOR: 'TwoFactor',
    RESET_PASSWORD: 'ResetPassword',
  },
  
  // Main Stack
  MAIN: {
    HOME: 'Home',
    ADD_PASSWORD: 'AddPassword',
    EDIT_PASSWORD: 'EditPassword',
    PASSWORD_DETAIL: 'PasswordDetail',
    PROFILE: 'Profile',
    SETTINGS: 'Settings',
    SECURITY: 'Security',
    BACKUP: 'Backup',
    CATEGORIES: 'Categories',
    ABOUT: 'About',
  },
  
  // Tab Names
  TABS: {
    HOME: 'HomeTab',
    ADD: 'AddTab',
    PROFILE: 'ProfileTab',
    SETTINGS: 'SettingsTab',
  },
};

// Localization
export const LOCALES = {
  'pt-BR': {
    appName: 'Gerenciador de Senhas',
    // Add more translations as needed
  },
  'en-US': {
    appName: 'Password Manager',
    // Add more translations as needed
  },
};

// API Endpoints
export const API_ENDPOINTS = {
  PASSWORD_STRENGTH_CHECK: 'https://api.pwnedpasswords.com/range/',
  PASSWORD_GENERATOR: 'https://api.random.org/',
  URL_METADATA: 'https://api.microlink.io/',
};

// Time Constants
export const TIME = {
  ONE_MINUTE: 60 * 1000,
  FIVE_MINUTES: 5 * 60 * 1000,
  FIFTEEN_MINUTES: 15 * 60 * 1000,
  ONE_HOUR: 60 * 60 * 1000,
  ONE_DAY: 24 * 60 * 60 * 1000,
  ONE_WEEK: 7 * 24 * 60 * 60 * 1000,
  ONE_MONTH: 30 * 24 * 60 * 60 * 1000,
};

// App Features
export const FEATURES = {
  BIOMETRIC_AUTH: Platform.OS === 'ios' ? 'Face ID' : 'Biometria',
  CLOUD_BACKUP: true,
  PASSWORD_GENERATOR: true,
  IMPORT_EXPORT: true,
  TWO_FACTOR_AUTH: true,
  DARK_MODE: true,
  AUTO_FILL: Platform.OS === 'ios',
  WIDGETS: Platform.OS === 'ios',
  OFFLINE_MODE: true,
  MULTI_DEVICE_SYNC: true,
  PASSWORD_SHARING: false, // Future feature
  PASSWORD_AUDIT: false, // Future feature
  BREACH_MONITORING: false, // Future feature
};

// App Limits
export const LIMITS = {
  MAX_PASSWORDS_FREE: 50,
  MAX_PASSWORDS_PREMIUM: 1000,
  MAX_CATEGORIES: 20,
  MAX_BACKUP_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_PASSWORD_LENGTH: 100,
  MAX_TITLE_LENGTH: 50,
  MAX_USERNAME_LENGTH: 100,
  MAX_LINK_LENGTH: 200,
  MAX_NOTES_LENGTH: 500,
  MAX_SEARCH_HISTORY: 10,
  MAX_RECENT_PASSWORDS: 10,
  MAX_FAILED_ATTEMPTS: 5,
};

// Regex Patterns
export const PATTERNS = {
  PASSWORD: {
    UPPERCASE: /[A-Z]/,
    LOWERCASE: /[a-z]/,
    NUMBER: /[0-9]/,
    SYMBOL: /[^A-Za-z0-9]/,
  },
  URL: {
    PROTOCOL: /^(https?:\/\/)/,
    DOMAIN: /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/,
    PATH: /^(\/[a-zA-Z0-9-._~!$&'()*+,;=:@%]*)*$/,
  },
  EMAIL: VALIDATION_RULES.EMAIL,
  PHONE: /^\+?[1-9]\d{1,14}$/,
  IP_ADDRESS: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
};

// Icon Names (Ionicons)
export const ICONS = {
  // Common
  HOME: 'home',
  SETTINGS: 'settings',
  PROFILE: 'person',
  ADD: 'add',
  EDIT: 'create',
  DELETE: 'trash',
  COPY: 'copy',
  SEARCH: 'search',
  FILTER: 'filter',
  SORT: 'swap-vertical',
  REFRESH: 'refresh',
  CLOSE: 'close',
  CHECKMARK: 'checkmark',
  ARROW_BACK: 'arrow-back',
  
  // Password related
  PASSWORD: 'lock-closed',
  PASSWORD_VISIBLE: 'eye',
  PASSWORD_HIDDEN: 'eye-off',
  KEY: 'key',
  FINGERPRINT: 'finger-print',
  SHIELD: 'shield-checkmark',
  
  // Categories
  CATEGORY_SOCIAL: 'people',
  CATEGORY_WORK: 'briefcase',
  CATEGORY_FINANCE: 'cash',
  CATEGORY_EMAIL: 'mail',
  CATEGORY_SHOPPING: 'cart',
  CATEGORY_ENTERTAINMENT: 'film',
  CATEGORY_EDUCATION: 'school',
  CATEGORY_HEALTH: 'medkit',
  CATEGORY_GOVERNMENT: 'business',
  CATEGORY_OTHER: 'folder',
  
  // Security
  SECURITY: 'shield',
  TWO_FACTOR: 'phone-portrait',
  BACKUP: 'cloud-upload',
  RESTORE: 'cloud-download',
  EXPORT: 'download',
  IMPORT: 'upload',
  
  // Status
  SUCCESS: 'checkmark-circle',
  ERROR: 'alert-circle',
  WARNING: 'warning',
  INFO: 'information-circle',
  
  // Actions
  SHARE: 'share',
  STAR: 'star',
  STAR_OUTLINE: 'star-outline',
  MORE: 'ellipsis-vertical',
  MENU: 'menu',
  NOTIFICATIONS: 'notifications',
  
  // Navigation
  TAB_HOME: 'home-outline',
  TAB_ADD: 'add-circle-outline',
  TAB_PROFILE: 'person-outline',
  TAB_SETTINGS: 'settings-outline',
};

// Animation Constants
export const ANIMATIONS = {
  DURATION: {
    SHORT: 150,
    MEDIUM: 300,
    LONG: 500,
  },
  EASING: {
    LINEAR: [0, 0, 1, 1],
    EASE_IN: [0.42, 0, 1, 1],
    EASE_OUT: [0, 0, 0.58, 1],
    EASE_IN_OUT: [0.42, 0, 0.58, 1],
  },
};

// Export all constants
export default {
  APP_INFO,
  FIREBASE_CONFIG_KEYS,
  STORAGE_KEYS,
  FIRESTORE_COLLECTIONS,
  PASSWORD_CATEGORIES,
  DEFAULT_CATEGORIES,
  PASSWORD_STRENGTH,
  ENCRYPTION,
  TWO_FACTOR,
  DEFAULT_SETTINGS,
  VALIDATION_RULES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  ROUTES,
  LOCALES,
  API_ENDPOINTS,
  TIME,
  FEATURES,
  LIMITS,
  PATTERNS,
  ICONS,
  ANIMATIONS,
};