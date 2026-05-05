import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TextInput, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { movieService } from '../services/movieService';
import MovieCard from '../components/MovieCard';
import { Search as SearchIcon, X } from 'lucide-react-native';

const DiscoverScreen = () => {
  const { isDarkMode } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchTrending(1);
  }, []);

  const fetchTrending = async (p) => {
    if (p === 1) setLoading(true);
    const res = await movieService.getTrendingMovies(p);
    if (p === 1) {
      setTrending(res);
      setLoading(false);
    } else {
      setTrending((prev) => [...prev, ...res]);
    }
    setHasMore(res.length > 0);
  };

  const handleSearch = async (text, p = 1) => {
    setQuery(text);
    setPage(p);
    if (text.length > 2) {
      if (p === 1) setLoading(true);
      const res = await movieService.searchMovies(text, p);
      if (p === 1) {
        setResults(res);
        setLoading(false);
      } else {
        setResults((prev) => [...prev, ...res]);
      }
      setHasMore(res.length > 0);
    } else if (text.length === 0) {
      setResults([]);
      setPage(1);
      fetchTrending(1);
    }
  };

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    if (query.length > 2) {
      const res = await movieService.searchMovies(query, nextPage);
      setResults((prev) => [...prev, ...res]);
      setHasMore(res.length > 0);
    } else {
      const res = await movieService.getTrendingMovies(nextPage);
      setTrending((prev) => [...prev, ...res]);
      setHasMore(res.length > 0);
    }
    setPage(nextPage);
    setLoadingMore(false);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setPage(1);
    fetchTrending(1);
  };

  const dataToDisplay = query.length > 2 ? results : trending;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc' }}>
      <View className="px-4 py-4">
        <View className={`flex-row items-center px-4 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
          <SearchIcon size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
          <TextInput
            placeholder="Search movies..."
            placeholderTextColor={isDarkMode ? '#94a3b8' : '#64748b'}
            className={`flex-1 h-12 ml-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
            value={query}
            onChangeText={(t) => handleSearch(t, 1)}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={clearSearch}>
              <X size={20} color={isDarkMode ? '#94a3b8' : '#64748b'} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View className="flex-1 px-2">
        <Text className={`px-4 mb-2 text-lg font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          {query.length > 2 ? `Results for "${query}"` : 'Trending Today'}
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color="#3b82f6" className="mt-10" />
        ) : (
          <FlatList
            data={dataToDisplay}
            numColumns={2}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            renderItem={({ item }) => (
              <View className="flex-1 items-center">
                <MovieCard movie={item} width="90%" />
              </View>
            )}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={loadingMore ? <ActivityIndicator size="small" color="#3b82f6" className="mv-4" /> : null}
            ListEmptyComponent={
              !loading && (
                <View className="items-center mt-20">
                  <Text className={`text-lg ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    No movies found.
                  </Text>
                </View>
              )
            }
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default DiscoverScreen;
