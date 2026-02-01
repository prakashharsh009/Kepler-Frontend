import React, {useState} from 'react';
import {View, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator} from 'react-native';
import {Searchbar, Card, Text, Avatar} from 'react-native-paper';
import {useQuery} from '@tanstack/react-query';
import {searchApi} from '../api/backendApi';
import {Team, League} from '../types';
import {useNavigation} from '@react-navigation/native';
import {useDebounce} from '../utils/useDebounce';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 300);
  const navigation = useNavigation();

  const {data: teams = [], isLoading: teamsLoading, error: teamsError} = useQuery({
    queryKey: ['search-teams', debouncedQuery],
    queryFn: () => searchApi.searchTeams(debouncedQuery),
    enabled: debouncedQuery.length > 2,
    retry: 1,
  });

  const {data: leagues = [], isLoading: leaguesLoading, error: leaguesError} = useQuery({
    queryKey: ['search-leagues', debouncedQuery],
    queryFn: () => searchApi.searchLeagues(debouncedQuery),
    enabled: debouncedQuery.length > 2,
    retry: 1,
  });

  const renderTeamItem = ({item}: {item: Team}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('TeamDetail' as never, {teamId: item.id} as never)}>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          {item.crestUrl && <Avatar.Image size={40} source={{uri: item.crestUrl}} />}
          <View style={styles.cardText}>
            <Text variant="titleMedium">{item.name}</Text>
            <Text variant="bodySmall" style={styles.subtitle}>
              {item.homeCity}
            </Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  const renderLeagueItem = ({item}: {item: League}) => (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium">{item.name}</Text>
        <Text variant="bodySmall" style={styles.subtitle}>
          {item.country}
        </Text>
      </Card.Content>
    </Card>
  );

  const allResults = [
    ...teams.map((t) => ({type: 'team' as const, data: t})),
    ...leagues.map((l) => ({type: 'league' as const, data: l})),
  ];

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search teams or leagues..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />
      {debouncedQuery.length > 2 && (
        <>
          {(teamsLoading || leaguesLoading) && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#6200ee" />
            </View>
          )}
          {(teamsError || leaguesError) && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>Failed to search. Please try again.</Text>
            </View>
          )}
          {!teamsLoading && !leaguesLoading && !teamsError && !leaguesError && (
            <FlatList
              data={allResults}
              keyExtractor={(item, index) => `${item.type}-${index}`}
              renderItem={({item}) =>
                item.type === 'team' ? renderTeamItem({item: item.data as Team}) : renderLeagueItem({item: item.data as League})
              }
              contentContainerStyle={styles.list}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No results found</Text>
                </View>
              }
            />
          )}
        </>
      )}
      {debouncedQuery.length <= 2 && debouncedQuery.length > 0 && (
        <View style={styles.hintContainer}>
          <Text style={styles.hintText}>Type at least 3 characters to search</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchbar: {
    margin: 16,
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
  loadingContainer: {
    padding: 32,
    alignItems: 'center',
  },
  errorContainer: {
    padding: 32,
    alignItems: 'center',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 14,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: '#757575',
    fontSize: 14,
  },
  hintContainer: {
    padding: 32,
    alignItems: 'center',
  },
  hintText: {
    color: '#757575',
    fontSize: 14,
    fontStyle: 'italic',
  },
});

export default SearchScreen;
