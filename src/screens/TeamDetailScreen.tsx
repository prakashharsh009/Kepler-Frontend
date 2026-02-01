import React from 'react';
import {View, StyleSheet, ScrollView, Image} from 'react-native';
import {Card, Text, Button, Avatar, ActivityIndicator} from 'react-native-paper';
import {useQuery} from '@tanstack/react-query';
import {teamsApi} from '../api/backendApi';
import {useRoute} from '@react-navigation/native';
import {useFavoritesStore} from '../store/favoritesStore';
import {Match} from '../types';

interface RouteParams {
  teamId: string;
}

const TeamDetailScreen = () => {
  const route = useRoute();
  const {teamId} = (route.params as RouteParams) || {};
  const {favoriteTeams, addFavorite, removeFavorite, isFavorite} = useFavoritesStore();

  const {data: team, isLoading: teamLoading, error: teamError} = useQuery({
    queryKey: ['team', teamId],
    queryFn: () => teamsApi.getTeamById(teamId),
    retry: 2,
  });

  const {data: matches = [], isLoading: matchesLoading, error: matchesError} = useQuery({
    queryKey: ['team-matches', teamId],
    queryFn: () => teamsApi.getTeamMatches(teamId),
    enabled: !!teamId,
    retry: 2,
  });

  if (teamLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Loading team details...</Text>
      </View>
    );
  }

  if (teamError || !team) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load team details</Text>
        <Text style={styles.errorSubtext}>Please try again later</Text>
      </View>
    );
  }

  const favorite = isFavorite(team.id);
  const upcomingMatches = matches
    .filter((m: Match) => m.status === 'scheduled')
    .slice(0, 5);

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content style={styles.headerContent}>
          {team.crestUrl && (
            <Avatar.Image size={100} source={{uri: team.crestUrl}} style={styles.crest} />
          )}
          <Text variant="headlineSmall" style={styles.teamName}>
            {team.name}
          </Text>
          {team.homeCity && (
            <Text variant="bodyMedium" style={styles.city}>
              {team.homeCity}
            </Text>
          )}
          <Button
            mode={favorite ? 'outlined' : 'contained'}
            onPress={() => (favorite ? removeFavorite(team.id) : addFavorite(team))}
            style={styles.favoriteButton}
            icon={favorite ? 'heart' : 'heart-outline'}>
            {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Upcoming Matches
          </Text>
          {matchesLoading ? (
            <View style={styles.matchesLoadingContainer}>
              <ActivityIndicator />
              <Text style={styles.loadingText}>Loading matches...</Text>
            </View>
          ) : matchesError ? (
            <Text style={styles.errorText}>Failed to load matches</Text>
          ) : upcomingMatches.length > 0 ? (
            upcomingMatches.map((match: Match) => (
              <View key={match.id} style={styles.matchItem}>
                <Text variant="bodyMedium">
                  {new Date(match.dateTime).toLocaleDateString()} -{' '}
                  {new Date(match.dateTime).toLocaleTimeString()}
                </Text>
                <Text variant="bodySmall" style={styles.matchStatus}>
                  {match.status}
                </Text>
              </View>
            ))
          ) : (
            <Text variant="bodyMedium" style={styles.noMatches}>
              No upcoming matches
            </Text>
          )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    color: '#757575',
    fontSize: 14,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 32,
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtext: {
    color: '#757575',
    fontSize: 14,
    textAlign: 'center',
  },
  matchesLoadingContainer: {
    padding: 16,
    alignItems: 'center',
  },
  headerCard: {
    margin: 16,
  },
  headerContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  crest: {
    marginBottom: 16,
  },
  teamName: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  city: {
    color: '#757575',
    marginBottom: 16,
  },
  favoriteButton: {
    marginTop: 8,
  },
  card: {
    margin: 16,
    marginTop: 0,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  matchItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  matchStatus: {
    color: '#757575',
    marginTop: 4,
  },
  noMatches: {
    color: '#757575',
    fontStyle: 'italic',
  },
});

export default TeamDetailScreen;
