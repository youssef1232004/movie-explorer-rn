import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { movieService } from '../services/movieService';
import MovieCard from '../components/MovieCard';
import SectionHeader from '../components/SectionHeader';
import { Sun, Moon } from 'lucide-react-native';

const MovieSection = ({ title, fetchData, initialData }) => {
  const [data, setData] = useState(initialData || []);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    const newData = await fetchData(nextPage);
    if (newData.length === 0) {
      setHasMore(false);
    } else {
      setData((prev) => [...prev, ...newData]);
      setPage(nextPage);
    }
    setLoadingMore(false);
  };

  return (
    <View className="mt-4">
      <SectionHeader title={title} />
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => <MovieCard movie={item} />}
        contentContainerStyle={{ paddingHorizontal: 8 }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loadingMore ? <ActivityIndicator size="small" color="#3b82f6" className="mx-4" /> : null}
      />
    </View>
  );
};

const HomeScreen = () => {
  const { isDarkMode, toggleTheme } = useApp();
  const [initialData, setInitialData] = useState({ trending: [], nowPlaying: [], topRated: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    const [trendingRes, nowPlayingRes, topRatedRes] = await Promise.all([
      movieService.getTrendingMovies(1),
      movieService.getNowPlayingMovies(1),
      movieService.getTopRatedMovies(1),
    ]);
    setInitialData({
      trending: trendingRes,
      nowPlaying: nowPlayingRes,
      topRated: topRatedRes,
    });
    setLoading(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc' }}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <Text className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          MOVIES
        </Text>
        <TouchableOpacity 
          onPress={toggleTheme}
          className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}
        >
          {isDarkMode ? <Sun size={20} color="#fbbf24" /> : <Moon size={20} color="#1e293b" />}
        </TouchableOpacity>
      </View>

      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#3b82f6" />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <MovieSection 
            title="Trending Now" 
            fetchData={movieService.getTrendingMovies} 
            initialData={initialData.trending} 
          />
          <MovieSection 
            title="Now Playing" 
            fetchData={movieService.getNowPlayingMovies} 
            initialData={initialData.nowPlaying} 
          />
          <MovieSection 
            title="Top Rated" 
            fetchData={movieService.getTopRatedMovies} 
            initialData={initialData.topRated} 
          />
          <View className="h-10" />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;
