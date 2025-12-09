import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Password } from '../../models/Password';

interface PasswordItemProps {
  password: Password;
  onPress: () => void;
  onCopy: () => void;
  onDelete: () => void;
}

const PasswordItem: React.FC<PasswordItemProps> = ({ 
  password, 
  onPress, 
  onCopy, 
  onDelete 
}) => {
  const getStrengthColor = () => {
    switch (password.strength) {
      case 'weak': return '#ff4444';
      case 'medium': return '#ffbb33';
      case 'strong': return '#00C851';
      default: return '#cccccc';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{password.title}</Text>
          <View style={[styles.strengthDot, { backgroundColor: getStrengthColor() }]} />
        </View>
        
        {password.username && (
          <Text style={styles.username}>{password.username}</Text>
        )}
        
        {password.link && (
          <Text style={styles.link} numberOfLines={1}>
            <Ionicons name="link" size={12} /> {password.link}
          </Text>
        )}
        
        <View style={styles.footer}>
          <Text style={styles.category}>{password.category}</Text>
          <View style={styles.actions}>
            <TouchableOpacity onPress={onCopy} style={styles.actionButton}>
              <Ionicons name="copy-outline" size={18} color="#666" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
              <Ionicons name="trash-outline" size={18} color="#ff4444" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  strengthDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: 8,
  },
  username: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  link: {
    fontSize: 12,
    color: '#007AFF',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  category: {
    fontSize: 12,
    color: '#999',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 12,
    padding: 4,
  },
});

export default PasswordItem;