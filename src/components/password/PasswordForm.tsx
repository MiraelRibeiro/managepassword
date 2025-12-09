import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import * as Clipboard from 'expo-clipboard';

import { Input, Button, Card } from '../common/index';
import { PasswordFormData, PasswordStrength } from '../../models/Password';

const passwordSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório').max(50, 'Título muito longo'),
  username: z.string().optional(),
  password: z.string().min(1, 'Senha é obrigatória').max(100, 'Senha muito longa'),
  link: z.string().url('URL inválida').optional().or(z.literal('')),
  category: z.string().optional(),
  notes: z.string().max(500, 'Notas muito longas').optional(),
});

type PasswordFormProps = {
  initialData?: Partial<PasswordFormData>;
  onSubmit: (data: PasswordFormData) => Promise<void> | void;
  onCancel?: () => void;
  isLoading?: boolean;
  submitButtonText?: string;
  showStrengthIndicator?: boolean;
};

const PasswordForm: React.FC<PasswordFormProps> = ({
  initialData = {},
  onSubmit,
  onCancel,
  isLoading = false,
  submitButtonText = 'Salvar',
  showStrengthIndicator = true,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    strength: 'weak',
    feedback: [],
  });
  const [isGeneratingPassword, setIsGeneratingPassword] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      title: initialData.title || '',
      username: initialData.username || '',
      password: initialData.password || '',
      link: initialData.link || '',
      category: initialData.category || 'Outros',
      notes: initialData.notes || '',
    },
    mode: 'onChange',
  });

  const password = watch('password');
  const categories = ['Social', 'Trabalho', 'Financeiro', 'Email', 'Outros'];

  useEffect(() => {
    if (password && showStrengthIndicator) {
      analyzePasswordStrength(password);
    }
  }, [password]);

  const analyzePasswordStrength = (pwd: string) => {
    let score = 0;
    const feedback: string[] = [];

    // Length check
    if (pwd.length >= 8) {
      score++;
    } else {
      feedback.push('Mínimo 8 caracteres');
    }

    // Upper case check
    if (/[A-Z]/.test(pwd)) {
      score++;
    } else {
      feedback.push('Adicione letras maiúsculas');
    }

    // Lower case check
    if (/[a-z]/.test(pwd)) {
      score++;
    } else {
      feedback.push('Adicione letras minúsculas');
    }

    // Numbers check
    if (/[0-9]/.test(pwd)) {
      score++;
    } else {
      feedback.push('Adicione números');
    }

    // Special characters check
    if (/[^A-Za-z0-9]/.test(pwd)) {
      score++;
    } else {
      feedback.push('Adicione caracteres especiais');
    }

    // Length bonus
    if (pwd.length >= 12) score++;

    let strength: 'weak' | 'medium' | 'strong';
    if (score <= 2) {
      strength = 'weak';
    } else if (score <= 4) {
      strength = 'medium';
    } else {
      strength = 'strong';
    }

    setPasswordStrength({ score, strength, feedback });
  };

  const generateStrongPassword = () => {
    setIsGeneratingPassword(true);
    
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    const allChars = lowercase + uppercase + numbers + symbols;
    let password = '';
    
    // Ensure at least one of each type
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];
    
    // Fill remaining length
    for (let i = 4; i < 12; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    // Shuffle password
    password = password.split('').sort(() => Math.random() - 0.5).join('');
    
    setValue('password', password, { shouldValidate: true });
    setIsGeneratingPassword(false);
  };

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('Copiado!', 'Texto copiado para a área de transferência');
  };

  const getStrengthColor = () => {
    switch (passwordStrength.strength) {
      case 'weak': return '#ff4444';
      case 'medium': return '#ffbb33';
      case 'strong': return '#00C851';
      default: return '#cccccc';
    }
  };

  const getStrengthText = () => {
    switch (passwordStrength.strength) {
      case 'weak': return 'Fraca';
      case 'medium': return 'Média';
      case 'strong': return 'Forte';
      default: return 'Desconhecida';
    }
  };

  const handleFormSubmit = (data: PasswordFormData) => {
    onSubmit(data);
  };

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Card padding="medium" margin="small">
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Título *"
              placeholder="Ex: Email Google"
              value={value}
              onChangeText={onChange}
              error={errors.title?.message}
              leftIcon={<Ionicons name="text-outline" size={20} color="#666" />}
            />
          )}
        />

        <Controller
          control={control}
          name="username"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Usuário/Email"
              placeholder="Ex: usuario@gmail.com"
              value={value}
              onChangeText={onChange}
              error={errors.username?.message}
              autoCapitalize="none"
              keyboardType="email-address"
              leftIcon={<Ionicons name="person-outline" size={20} color="#666" />}
              rightIcon={
                value ? (
                  <TouchableOpacity onPress={() => copyToClipboard(value)}>
                    <Ionicons name="copy-outline" size={18} color="#007AFF" />
                  </TouchableOpacity>
                ) : undefined
              }
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <View>
              <Input
                label="Senha *"
                placeholder="Digite a senha"
                value={value}
                onChangeText={onChange}
                error={errors.password?.message}
                secureTextEntry={!showPassword}
                leftIcon={<Ionicons name="lock-closed-outline" size={20} color="#666" />}
                rightIcon={
                  <View style={styles.passwordIcons}>
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Ionicons
                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                        size={20}
                        color="#666"
                      />
                    </TouchableOpacity>
                    {value ? (
                      <TouchableOpacity 
                        onPress={() => copyToClipboard(value)}
                        style={styles.copyIcon}
                      >
                        <Ionicons name="copy-outline" size={18} color="#007AFF" />
                      </TouchableOpacity>
                    ) : null}
                  </View>
                }
              />
              
              {showStrengthIndicator && value && (
                <View style={styles.strengthContainer}>
                  <View style={styles.strengthBar}>
                    <View 
                      style={[
                        styles.strengthFill, 
                        { 
                          width: `${(passwordStrength.score / 6) * 100}%`,
                          backgroundColor: getStrengthColor(),
                        }
                      ]} 
                    />
                  </View>
                  <View style={styles.strengthInfo}>
                    <Text style={[styles.strengthText, { color: getStrengthColor() }]}>
                      {getStrengthText()}
                    </Text>
                    <Text style={styles.strengthScore}>
                      {passwordStrength.score}/6 pontos
                    </Text>
                  </View>
                  {passwordStrength.feedback.length > 0 && (
                    <View style={styles.feedbackContainer}>
                      {passwordStrength.feedback.slice(0, 2).map((item, index) => (
                        <Text key={index} style={styles.feedbackText}>
                          • {item}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>
              )}
              
              <Button
                title="Gerar Senha Forte"
                variant="outline"
                size="small"
                onPress={generateStrongPassword}
                loading={isGeneratingPassword}
                style={styles.generateButton}
                leftIcon={
                  <Ionicons name="refresh-outline" size={16} color="#007AFF" />
                }
              />
            </View>
          )}
        />

        <Controller
          control={control}
          name="link"
          render={({ field: { onChange, value } }) => (
            <Input
              label="URL do Site"
              placeholder="Ex: https://google.com"
              value={value}
              onChangeText={onChange}
              error={errors.link?.message}
              autoCapitalize="none"
              keyboardType="url"
              leftIcon={<Ionicons name="link-outline" size={20} color="#666" />}
            />
          )}
        />

        <Controller
          control={control}
          name="category"
          render={({ field: { onChange, value } }) => (
            <View style={styles.categoryContainer}>
              <Text style={styles.categoryLabel}>Categoria</Text>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                style={styles.categoryScroll}
              >
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryChip,
                      value === category && styles.categoryChipSelected,
                    ]}
                    onPress={() => onChange(category)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        value === category && styles.categoryTextSelected,
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              {errors.category?.message && (
                <Text style={styles.errorText}>{errors.category.message}</Text>
              )}
            </View>
          )}
        />

        <Controller
          control={control}
          name="notes"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Notas"
              placeholder="Observações adicionais..."
              value={value}
              onChangeText={onChange}
              error={errors.notes?.message}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={styles.notesInput}
              leftIcon={<Ionicons name="document-text-outline" size={20} color="#666" />}
            />
          )}
        />
      </Card>

      <View style={styles.actionsContainer}>
        {onCancel && (
          <Button
            title="Cancelar"
            variant="outline"
            onPress={onCancel}
            style={styles.cancelButton}
            disabled={isLoading}
          />
        )}
        <Button
          title={submitButtonText}
          onPress={handleSubmit(handleFormSubmit)}
          loading={isLoading}
          disabled={isLoading || !isValid}
          style={styles.submitButton}
          leftIcon={<Ionicons name="save-outline" size={20} color="#FFFFFF" />}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  passwordIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  copyIcon: {
    marginLeft: 8,
  },
  strengthContainer: {
    marginTop: 8,
    marginBottom: 12,
  },
  strengthBar: {
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 4,
  },
  strengthFill: {
    height: '100%',
    borderRadius: 2,
  },
  strengthInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: '600',
  },
  strengthScore: {
    fontSize: 10,
    color: '#999',
  },
  feedbackContainer: {
    marginTop: 4,
  },
  feedbackText: {
    fontSize: 10,
    color: '#ff4444',
    marginBottom: 2,
  },
  generateButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  categoryContainer: {
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
    marginBottom: 8,
  },
  categoryScroll: {
    flexDirection: 'row',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  categoryChipSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  categoryTextSelected: {
    color: '#FFFFFF',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
  },
  notesInput: {
    minHeight: 80,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  cancelButton: {
    flex: 1,
    marginRight: 8,
  },
  submitButton: {
    flex: 2,
  },
});

export default PasswordForm;