import React, {useEffect} from 'react';
import {View, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {Card, Text, Avatar, Button} from 'react-native-paper';
import {useFavoritesStore} from '../store/favoritesStore';
import {useNavigation} from '@react-navigation/native';
import {Team} from '../types';

const FavoritesScreen = () => {
  const {favoriteTeams, loadFavorites, removeFavorite} = useFavoritesStore();
  const navigation = useNavigation();

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const renderTeamItem = ({item}: {item: Team}) => (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        {item.crestUrl && <Avatar.Image size={50} source={{uri: item.crestUrl}} />}
        <View style={styles.cardText}>
          <Text variant="titleMedium">{item.name}</Text>
          <Text variant="bodySmall" style={styles.subtitle}>
            {item.homeCity}
          </Text>
        </View>
        <Button
          mode="outlined"
          onPress={() => removeFavorite(item.id)}
          style={styles.removeButton}>
          Remove
        </Button>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => navigation.navigate('TeamDetail' as never, {teamId: item.id} as never)}>
          View Details
        </Button>
      </Card.Actions>
    </Card>
  );

  if (favoriteTeams.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text variant="headlineSmall" style={styles.emptyText}>
          No favorites yet
        </Text>
        <Text variant="bodyMedium" style={styles.emptySubtext}>
          Add teams to your favorites to see them here
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteTeams}
        renderItem={renderTeamItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardText: {
    marginLeft: 12,
    flex: 1,
  },
  subtitle: {
    color: '#757575',
    marginTop: 4,
  },
  removeButton: {
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    color: '#757575',
    textAlign: 'center',
  },
});

export default FavoritesScreen;
