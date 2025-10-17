import React, {useState, useCallback} from 'react';
import {
  View,
  ScrollView,
  Text,
  Image,
  Alert,
  StyleSheet,
  SafeAreaView,
  Linking,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useContacts} from '../../utils/ContactContext';
import CustomButton from '../../components/common/CustomButton';
import {Colors, Fonts, Spacing, GlobalStyles} from '../../styles/globalStyles';
import {formatContactName} from '../../data/contactsData';

const ContactDetailsScreen = ({navigation, route}) => {
  const {contactId} = route.params;
  const {contacts, toggleFavorite, deleteContact} = useContacts();
  
  const contact = contacts.find(c => c.id === contactId);
  const [loading, setLoading] = useState(false);

  if (!contact) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[GlobalStyles.centered, {flex: 1}]}>
          <Text>Contact not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const fullName = formatContactName(contact);
  const initials = `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase();

  const handleCallPress = useCallback(() => {
    const url = `tel:${contact.phone}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Phone calls are not supported on this device');
      }
    });
  }, [contact.phone]);

  const handleMessagePress = useCallback(() => {
    const url = `sms:${contact.phone}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'SMS is not supported on this device');
      }
    });
  }, [contact.phone]);

  const handleEmailPress = useCallback(() => {
    const url = `mailto:${contact.email}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Email is not supported on this device');
      }
    });
  }, [contact.email]);

  const handleFavoritePress = useCallback(async () => {
    await toggleFavorite(contact.id);
  }, [contact.id, toggleFavorite]);

  const handleEditPress = useCallback(() => {
    navigation.navigate('AddContact', {contact});
  }, [navigation, contact]);

  const handleDeletePress = useCallback(() => {
    Alert.alert(
      'Delete Contact',
      `Are you sure you want to delete ${fullName}?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              await deleteContact(contact.id);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete contact');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  }, [contact.id, fullName, deleteContact, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.avatarContainer}>
            {contact.avatar ? (
              <Image
                source={{uri: contact.avatar}}
                style={styles.avatar}
                accessible={true}
                accessibilityRole="image"
                accessibilityLabel={`${fullName} profile picture`}
              />
            ) : (
              <View style={[styles.avatar, styles.avatarPlaceholder]}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>
            )}
            {contact.favorite && (
              <View style={styles.favoriteBadge}>
                <Icon name="star" size={16} color={Colors.secondary}/>
              </View>
            )}
          </View>
          
          <Text style={styles.name}>{fullName}</Text>
          {contact.company && (
            <Text style={styles.company}>{contact.company}</Text>
          )}
          
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleFavoritePress}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel={contact.favorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Icon 
                name={contact.favorite ? 'star' : 'star-border'}
                size={24}
                color={contact.favorite ? Colors.secondary : Colors.text.secondary}
              />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleCallPress}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel={`Call ${fullName}`}
            >
              <Icon name="phone" size={24} color={Colors.primary}/>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleMessagePress}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel={`Message ${fullName}`}
            >
              <Icon name="message" size={24} color={Colors.primary}/>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={handleEmailPress}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel={`Email ${fullName}`}
            >
              <Icon name="email" size={24} color={Colors.primary}/>
            </TouchableOpacity>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <View style={styles.infoItem}>
            <Icon name="phone" size={20} color={Colors.text.secondary} style={styles.infoIcon}/>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>{contact.phone}</Text>
            </View>
          </View>
          
          <View style={styles.infoItem}>
            <Icon name="email" size={20} color={Colors.text.secondary} style={styles.infoIcon}/>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{contact.email}</Text>
            </View>
          </View>
          
          {contact.company && (
            <View style={styles.infoItem}>
              <Icon name="business" size={20} color={Colors.text.secondary} style={styles.infoIcon}/>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Company</Text>
                <Text style={styles.infoValue}>{contact.company}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Notes Section */}
        {contact.notes && (
          <View style={styles.notesSection}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text style={styles.notesText}>{contact.notes}</Text>
          </View>
        )}
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footerActions}>
        <CustomButton
          title="Edit Contact"
          onPress={handleEditPress}
          variant="outline"
          style={styles.footerButton}
        />
        <CustomButton
          title="Delete Contact"
          onPress={handleDeletePress}
          loading={loading}
          disabled={loading}
          variant="outline"
          style={[styles.footerButton, styles.deleteButton]}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.container,
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  headerSection: {
    ...GlobalStyles.centered,
    paddingVertical: Spacing.xl,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.md,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    backgroundColor: Colors.primary,
    ...GlobalStyles.centered,
  },
  avatarText: {
    color: Colors.text.light,
    fontSize: Fonts.xlarge,
    fontWeight: 'bold',
  },
  favoriteBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 4,
    elevation: 2,
  },
  name: {
    fontSize: Fonts.xlarge,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  company: {
    fontSize: Fonts.medium,
    color: Colors.text.secondary,
    marginBottom: Spacing.lg,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  iconButton: {
    padding: Spacing.md,
    marginHorizontal: Spacing.sm,
  },
  infoSection: {
    ...GlobalStyles.card,
    marginHorizontal: Spacing.md,
  },
  sectionTitle: {
    fontSize: Fonts.large,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  infoIcon: {
    marginRight: Spacing.md,
    width: 24,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: Fonts.medium,
    color: Colors.text.primary,
  },
  notesSection: {
    ...GlobalStyles.card,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
  },
  notesText: {
    fontSize: Fonts.medium,
    color: Colors.text.primary,
    lineHeight: 22,
  },
  footerActions: {
    flexDirection: 'row',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footerButton: {
    flex: 1,
    marginHorizontal: Spacing.sm,
  },
  deleteButton: {
    borderColor: Colors.accent,
  },
});

export default ContactDetailsScreen;