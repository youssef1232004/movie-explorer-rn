import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import MovieCard from '../components/MovieCard';
import { HeartOff } from 'lucide-react-native';

const FavoritesScreen = () => {
  const { isDarkMode, favorites } = useApp();
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc' }}>
      <View className="px-4 py-4">
        <Text className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
          MY FAVORITES
        </Text>
      </View>

      {favorites.length === 0 ? (
        <View className="flex-1 items-center justify-center px-10">
          <HeartOff size={80} color={isDarkMode ? '#334155' : '#cbd5e1'} />
          <Text className={`mt-6 text-xl font-bold text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            No favorites yet!
          </Text>
          <Text className={`mt-2 text-center ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            Explore and add your favorite movies here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View className="flex-1 items-center">
              <MovieCard movie={item} width="90%" />
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </SafeAreaView>
  );
};

export default FavoritesScreen;
