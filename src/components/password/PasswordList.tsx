import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

import { Card, Loading, Modal } from '../common';
import PasswordItem from './PasswordItem';
import { Password } from '../../models/Password';

interface PasswordListProps {
  passwords: Password[];
  loading?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  onEditPassword: (password: Password) => void;
  onDeletePassword: (passwordId: string) => Promise<void>;
  onCopyPassword?: (password: string) => void;
  emptyListMessage?: string;
  searchPlaceholder?: string;
  showSearch?: boolean;
  showCategoryFilter?: boolean;
  showStrengthFilter?: boolean;
}

const PasswordList: React.FC<PasswordListProps> = ({
  passwords,
  loading = false,
  refreshing = false,
  onRefresh,
  onEditPassword,
  onDeletePassword,
  onCopyPassword,
  emptyListMessage = 'Nenhuma senha cadastrada',
  searchPlaceholder = 'Buscar senhas...',
  showSearch = true,
  showCategoryFilter = true,
  showStrengthFilter = true,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedStrength, setSelectedStrength] = useState<string>('Todos');
  const [sortBy, setSortBy] = useState<'title' | 'updatedAt' | 'category'>('updatedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedPassword, setSelectedPassword] = useState<Password | null>(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [passwordToDelete, setPasswordToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Extract unique categories
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(passwords.map(p => p.category || 'Outros'))
    );
    return ['Todos', ...uniqueCategories.sort()];
  }, [passwords]);

  // Filter and sort passwords
  const filteredPasswords = useMemo(() => {
    let filtered = passwords.filter(password => {
      // Search filter
      const matchesSearch = searchQuery === '' ||
        password.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        password.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        password.link?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        password.notes?.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory = selectedCategory === 'Todos' ||
        password.category === selectedCategory ||
        (selectedCategory === 'Outros' && !password.category);

      // Strength filter
      const matchesStrength = selectedStrength === 'Todos' ||
        password.strength === selectedStrength;

      return matchesSearch && matchesCategory && matchesStrength;
    });

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'category':
          const catA = a.category || 'Outros';
          const catB = b.category || 'Outros';
          comparison = catA.localeCompare(catB);
          break;
        case 'updatedAt':
        default:
          comparison = b.updatedAt.getTime() - a.updatedAt.getTime();
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [passwords, searchQuery, selectedCategory, selectedStrength, sortBy, sortOrder]);

  const handleCopyPassword = async (password: string) => {
    try {
      await Clipboard.setStringAsync(password);
      if (onCopyPassword) {
        onCopyPassword(password);
      }
      Alert.alert('Sucesso', 'Senha copiada para a área de transferência');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível copiar a senha');
    }
  };

  const handleDeletePress = (passwordId: string) => {
    setPasswordToDelete(passwordId);
    setIsDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (!passwordToDelete) return;

    try {
      setIsDeleting(true);
      await onDeletePassword(passwordToDelete);
      setIsDeleteModalVisible(false);
      setPasswordToDelete(null);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir a senha');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleQuickActions = (password: Password, action: 'copy' | 'edit' | 'delete') => {
    switch (action) {
      case 'copy':
        handleCopyPassword(password.password);
        break;
      case 'edit':
        onEditPassword(password);
        break;
      case 'delete':
        handleDeletePress(password.id);
        break;
    }
  };

  const renderPasswordItem = useCallback(({ item }: { item: Password }) => (
    <PasswordItem
      password={item}
      onPress={() => setSelectedPassword(item)}
      onCopy={() => handleQuickActions(item, 'copy')}
      onDelete={() => handleQuickActions(item, 'delete')}
    />
  ), []);

  const renderEmptyList = () => {
    if (loading) {
      return <Loading text="Carregando senhas..." />;
    }

    return (
      <Card padding="large" margin="medium">
        <View style={styles.emptyContainer}>
          <Ionicons name="lock-open-outline" size={64} color="#cccccc" />
          <Text style={styles.emptyTitle}>{emptyListMessage}</Text>
          <Text style={styles.emptySubtitle}>
            {searchQuery || selectedCategory !== 'Todos' || selectedStrength !== 'Todos'
              ? 'Tente ajustar seus filtros de busca'
              : 'Adicione sua primeira senha usando o botão "+" abaixo'}
          </Text>
        </View>
      </Card>
    );
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      {showSearch && (
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          ) : null}
        </View>
      )}

      <View style={styles.filterContainer}>
        {showCategoryFilter && (
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Categoria:</Text>
            <ScrollableFilter
              options={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </View>
        )}

        {showStrengthFilter && (
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Força:</Text>
            <ScrollableFilter
              options={['Todos', 'weak', 'medium', 'strong']}
              selected={selectedStrength}
              onSelect={setSelectedStrength}
              renderOption={(option) => {
                switch (option) {
                  case 'weak': return 'Fraca';
                  case 'medium': return 'Média';
                  case 'strong': return 'Forte';
                  default: return option;
                }
              }}
            />
          </View>
        )}

        <View style={styles.sortContainer}>
          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => {
              if (sortBy === 'updatedAt') {
                setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
              } else {
                setSortBy('updatedAt');
                setSortOrder('desc');
              }
            }}
          >
            <Ionicons
              name={sortBy === 'updatedAt' && sortOrder === 'desc' ? 'arrow-down' : 'arrow-up'}
              size={16}
              color="#007AFF"
            />
            <Text style={styles.sortText}>Data</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => {
              if (sortBy === 'title') {
                setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
              } else {
                setSortBy('title');
                setSortOrder('asc');
              }
            }}
          >
            <Ionicons
              name={sortBy === 'title' && sortOrder === 'asc' ? 'arrow-down' : 'arrow-up'}
              size={16}
              color="#007AFF"
            />
            <Text style={styles.sortText}>Nome</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.resultsText}>
        {filteredPasswords.length} {filteredPasswords.length === 1 ? 'resultado' : 'resultados'}
      </Text>
    </View>
  );

  if (loading && passwords.length === 0) {
    return <Loading text="Carregando senhas..." variant="fullscreen" />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredPasswords}
        renderItem={renderPasswordItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyList}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#007AFF']}
              tintColor="#007AFF"
            />
          ) : undefined
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />

      {/* Password Detail Modal */}
      <Modal
        visible={!!selectedPassword}
        onClose={() => setSelectedPassword(null)}
        title={selectedPassword?.title}
        size="medium"
      >
        {selectedPassword && (
          <View style={styles.detailContainer}>
            <DetailRow label="Usuário" value={selectedPassword.username} copyable />
            <DetailRow label="Senha" value={selectedPassword.password} copyable secure />
            <DetailRow label="URL" value={selectedPassword.link} copyable link />
            <DetailRow label="Categoria" value={selectedPassword.category || 'Outros'} />
            <DetailRow label="Força" value={selectedPassword.strength} strength />
            <DetailRow 
              label="Criado em" 
              value={selectedPassword.createdAt.toLocaleDateString('pt-BR')} 
            />
            
            {selectedPassword.notes && (
              <View style={styles.notesContainer}>
                <Text style={styles.notesLabel}>Notas</Text>
                <Text style={styles.notesText}>{selectedPassword.notes}</Text>
              </View>
            )}

            <View style={styles.detailActions}>
              <TouchableOpacity
                style={styles.detailActionButton}
                onPress={() => {
                  setSelectedPassword(null);
                  onEditPassword(selectedPassword);
                }}
              >
                <Ionicons name="create-outline" size={20} color="#007AFF" />
                <Text style={styles.detailActionText}>Editar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.detailActionButton}
                onPress={() => {
                  handleCopyPassword(selectedPassword.password);
                  setSelectedPassword(null);
                }}
              >
                <Ionicons name="copy-outline" size={20} color="#28A745" />
                <Text style={styles.detailActionText}>Copiar Senha</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={isDeleteModalVisible}
        onClose={() => setIsDeleteModalVisible(false)}
        title="Confirmar Exclusão"
        showCloseButton={!isDeleting}
        closeOnBackdropPress={!isDeleting}
      >
        <View style={styles.deleteModalContent}>
          <Ionicons name="warning-outline" size={48} color="#ff4444" />
          <Text style={styles.deleteModalTitle}>Tem certeza?</Text>
          <Text style={styles.deleteModalText}>
            Esta senha será permanentemente excluída. Esta ação não pode ser desfeita.
          </Text>
          
          <View style={styles.deleteModalActions}>
            <Button
              title="Cancelar"
              variant="outline"
              onPress={() => setIsDeleteModalVisible(false)}
              disabled={isDeleting}
              style={styles.deleteCancelButton}
            />
            <Button
              title={isDeleting ? 'Excluindo...' : 'Excluir'}
              variant="danger"
              onPress={confirmDelete}
              loading={isDeleting}
              disabled={isDeleting}
              style={styles.deleteConfirmButton}
              leftIcon={<Ionicons name="trash-outline" size={18} color="#FFFFFF" />}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Componente auxiliar para filtros roláveis
interface ScrollableFilterProps {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
  renderOption?: (option: string) => string;
}

const ScrollableFilter: React.FC<ScrollableFilterProps> = ({
  options,
  selected,
  onSelect,
  renderOption = (option) => option,
}) => (
  <FlatList
    data={options}
    horizontal
    showsHorizontalScrollIndicator={false}
    renderItem={({ item }) => (
      <TouchableOpacity
        style={[
          styles.filterChip,
          selected === item && styles.filterChipSelected,
        ]}
        onPress={() => onSelect(item)}
      >
        <Text
          style={[
            styles.filterChipText,
            selected === item && styles.filterChipTextSelected,
          ]}
        >
          {renderOption(item)}
        </Text>
      </TouchableOpacity>
    )}
    keyExtractor={(item) => item}
    style={styles.filterScroll}
  />
);

// Componente auxiliar para linha de detalhe
interface DetailRowProps {
  label: string;
  value?: string;
  copyable?: boolean;
  secure?: boolean;
  link?: boolean;
  strength?: boolean;
}

const DetailRow: React.FC<DetailRowProps> = ({
  label,
  value,
  copyable = false,
  secure = false,
  link = false,
  strength = false,
}) => {
  const [showValue, setShowValue] = useState(!secure);

  if (!value) return null;

  const getStrengthColor = (strengthValue?: string) => {
    switch (strengthValue) {
      case 'weak': return '#ff4444';
      case 'medium': return '#ffbb33';
      case 'strong': return '#00C851';
      default: return '#666';
    }
  };

  const getStrengthText = (strengthValue?: string) => {
    switch (strengthValue) {
      case 'weak': return 'Fraca';
      case 'medium': return 'Média';
      case 'strong': return 'Forte';
      default: return 'Desconhecida';
    }
  };

  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}:</Text>
      <View style={styles.detailValueContainer}>
        {strength ? (
          <View style={styles.strengthValue}>
            <View
              style={[
                styles.strengthIndicator,
                { backgroundColor: getStrengthColor(value) },
              ]}
            />
            <Text style={[styles.detailValue, { color: getStrengthColor(value) }]}>
              {getStrengthText(value)}
            </Text>
          </View>
        ) : link ? (
          <TouchableOpacity onPress={() => {/* Abrir link */}}>
            <Text style={styles.linkValue} numberOfLines={1}>
              {value}
            </Text>
          </TouchableOpacity>
        ) : secure ? (
          <View style={styles.secureValueContainer}>
            <Text style={styles.detailValue}>
              {showValue ? value : '••••••••'}
            </Text>
            <TouchableOpacity
              onPress={() => setShowValue(!showValue)}
              style={styles.secureToggle}
            >
              <Ionicons
                name={showValue ? 'eye-off-outline' : 'eye-outline'}
                size={18}
                color="#666"
              />
            </TouchableOpacity>
          </View>
        ) : (
          <Text style={styles.detailValue} numberOfLines={2}>
            {value}
          </Text>
        )}
        
        {copyable && (
          <TouchableOpacity
            onPress={() => Clipboard.setStringAsync(value)}
            style={styles.copyButton}
          >
            <Ionicons name="copy-outline" size={16} color="#007AFF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const Button: React.FC<any> = ({ title, variant, onPress, loading, disabled, style, leftIcon }) => (
  <TouchableOpacity
    style={[
      styles.button,
      variant === 'danger' && styles.buttonDanger,
      variant === 'outline' && styles.buttonOutline,
      disabled && styles.buttonDisabled,
      style,
    ]}
    onPress={onPress}
    disabled={disabled || loading}
  >
    {loading ? (
      <ActivityIndicator size="small" color="#FFFFFF" />
    ) : (
      <>
        {leftIcon}
        <Text
          style={[
            styles.buttonText,
            variant === 'outline' && styles.buttonTextOutline,
            variant === 'danger' && styles.buttonTextDanger,
          ]}
        >
          {title}
        </Text>
      </>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  listContent: {
    paddingBottom: 20,
  },
  headerContainer: {
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    padding: 0,
  },
  filterContainer: {
    marginBottom: 12,
  },
  filterGroup: {
    marginBottom: 8,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 4,
  },
  filterScroll: {
    flexGrow: 0,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: '#F0F0F0',
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterChipSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  filterChipTextSelected: {
    color: '#FFFFFF',
  },
  sortContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    padding: 4,
  },
  sortText: {
    fontSize: 12,
    color: '#007AFF',
    marginLeft: 4,
    fontWeight: '500',
  },
  resultsText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  detailContainer: {
    padding: 16,
  },
  detailRow: {
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  detailValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailValue: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  strengthValue: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  strengthIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  linkValue: {
    fontSize: 16,
    color: '#007AFF',
    flex: 1,
    textDecorationLine: 'underline',
  },
  secureValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  secureToggle: {
    marginLeft: 8,
  },
  copyButton: {
    padding: 4,
    marginLeft: 8,
  },
  notesContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  notesLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  notesText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  detailActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  detailActionButton: {
    alignItems: 'center',
    padding: 12,
  },
  detailActionText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  deleteModalContent: {
    alignItems: 'center',
    padding: 20,
  },
  deleteModalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  deleteModalText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  deleteModalActions: {
    flexDirection: 'row',
    width: '100%',
  },
  deleteCancelButton: {
    flex: 1,
    marginRight: 8,
  },
  deleteConfirmButton: {
    flex: 1,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#007AFF',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  buttonDanger: {
    backgroundColor: '#DC3545',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextOutline: {
    color: '#007AFF',
  },
  buttonTextDanger: {
    color: '#FFFFFF',
  },
});

export default PasswordList;