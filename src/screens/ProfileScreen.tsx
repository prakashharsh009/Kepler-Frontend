import React from 'react';
import {View, StyleSheet, ScrollView} from 'react-native';
import {Card, Text, Button, Avatar} from 'react-native-paper';
import {useAuthStore} from '../store/authStore';
import {useNavigation} from '@react-navigation/native';

const ProfileScreen = () => {
  const {user, logout} = useAuthStore();
  const navigation = useNavigation();

  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{name: 'Login' as never}],
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content style={styles.profileContent}>
          <Avatar.Text size={80} label={user?.name?.charAt(0).toUpperCase() || 'U'} />
          <Text variant="headlineSmall" style={styles.name}>
            {user?.name}
          </Text>
          <Text variant="bodyMedium" style={styles.email}>
            {user?.email}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Account Settings
          </Text>
          <Button mode="outlined" onPress={() => {}} style={styles.button}>
            Edit Profile
          </Button>
          <Button mode="outlined" onPress={() => {}} style={styles.button}>
            Notifications
          </Button>
          <Button mode="outlined" onPress={() => {}} style={styles.button}>
            Privacy Settings
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Button mode="contained" onPress={handleLogout} style={styles.logoutButton}>
            Logout
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    marginBottom: 0,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  name: {
    marginTop: 16,
    fontWeight: 'bold',
  },
  email: {
    marginTop: 8,
    color: '#757575',
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  button: {
    marginBottom: 8,
  },
  logoutButton: {
    marginTop: 8,
    backgroundColor: '#d32f2f',
  },
});

export default ProfileScreen;
