import React from 'react';
import { View, Text, SafeAreaView, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useApp } from '../context/AppContext';
import { IMAGE_BASE_URL, FALLBACK_IMAGE } from '../services/movieService';
import { Heart, Star, Calendar, ChevronLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const MovieDetailsScreen = ({ route }) => {
  const { movie } = route.params;
  const { isDarkMode, toggleFavorite, isFavorite } = useApp();
  const navigation = useNavigation();
  
  const posterUrl = movie.poster_path 
    ? `${IMAGE_BASE_URL}${movie.poster_path}` 
    : FALLBACK_IMAGE;

  const fav = isFavorite(movie.id);

  return (
    <View style={{ flex: 1, backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc' }}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Header Image */}
        <View className="relative">
          <Image 
            source={{ uri: posterUrl }} 
            className="w-full h-[550px]"
            resizeMode="cover"
          />
          
          {/* Back Button */}
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            className="absolute top-12 left-6 p-2 rounded-full bg-black/40"
          >
            <ChevronLeft size={24} color="white" />
          </TouchableOpacity>

          {/* Bottom Shadow Overlay */}
          <View className="absolute bottom-0 left-0 right-0 h-40 bg-black/40" />
        </View>

        {/* Content */}
        <View className={`px-6 py-8 -mt-20 rounded-t-[40px] ${isDarkMode ? 'bg-slate-900' : 'bg-white'}`}>
          <View className="flex-row justify-between items-start">
            <View className="flex-1 mr-4">
              <Text className={`text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {movie.title}
              </Text>
            </View>
            <TouchableOpacity 
              onPress={() => toggleFavorite(movie)}
              className={`p-4 rounded-full ${fav ? 'bg-red-500/20' : isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}
            >
              <Heart size={28} color={fav ? '#ef4444' : isDarkMode ? '#94a3b8' : '#64748b'} fill={fav ? '#ef4444' : 'transparent'} />
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View className="flex-row mt-6 space-x-4">
            <View className={`flex-row items-center px-4 py-2 rounded-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-amber-50'}`}>
              <Star size={20} color="#fbbf24" fill="#fbbf24" />
              <Text className={`ml-2 font-bold ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                {movie.vote_average?.toFixed(1)} / 10
              </Text>
            </View>
            
            <View className={`flex-row items-center px-4 py-2 rounded-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-blue-50'}`}>
              <Calendar size={18} color="#3b82f6" />
              <Text className={`ml-2 font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                {movie.release_date || 'Unknown'}
              </Text>
            </View>
          </View>

          {/* Overview */}
          <View className="mt-8">
            <Text className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Overview
            </Text>
            <Text className={`mt-4 text-base leading-7 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {movie.overview || 'No overview available.'}
            </Text>
          </View>

          {/* Extra Padding for bottom */}
          <View className="h-20" />
        </View>
      </ScrollView>
    </View>
  );
};

export default MovieDetailsScreen;
