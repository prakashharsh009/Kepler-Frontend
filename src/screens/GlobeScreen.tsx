import React, {useEffect, useState} from 'react';
import {View, StyleSheet, ActivityIndicator, Alert, Text} from 'react-native';
import {useQuery} from '@tanstack/react-query';
import {teamsApi} from '../api/backendApi';
import {Team} from '../types';
import {useNavigation} from '@react-navigation/native';
import GlobeWebView from '../components/Globe/GlobeWebView';
import {useSocket} from '../hooks/useSocket';
import {useQueryClient} from '@tanstack/react-query';

const GlobeScreen = () => {
  const [globeData, setGlobeData] = useState<Array<{lat: number; lng: number; team: Team}>>([]);
  const navigation = useNavigation();
  const queryClient = useQueryClient();

  const {data: teams, isLoading, error, refetch} = useQuery({
    queryKey: ['teams'],
    queryFn: teamsApi.getAllTeams,
    retry: 2,
    retryDelay: 1000,
  });

  // Listen for real-time match updates
  useSocket((match) => {
    // Invalidate matches queries when a match is updated
    queryClient.invalidateQueries({queryKey: ['team-matches']});
  });

  useEffect(() => {
    if (teams && teams.length > 0) {
      const markers = teams
        .filter((team) => team.stadiumLat && team.stadiumLng)
        .map((team) => ({
          lat: team.stadiumLat,
          lng: team.stadiumLng,
          team,
        }));
      setGlobeData(markers);
    }
  }, [teams]);

  const handleMarkerClick = (teamId: string) => {
    navigation.navigate('TeamDetail' as never, {teamId} as never);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Loading teams...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load teams data</Text>
        <Text style={styles.errorSubtext}>Please check your connection and try again</Text>
      </View>
    );
  }

  if (globeData.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No teams found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <GlobeWebView teams={globeData} onMarkerClick={handleMarkerClick} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    color: '#fff',
    marginTop: 16,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 32,
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtext: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  emptyText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default GlobeScreen;
