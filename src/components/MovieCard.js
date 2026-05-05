import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IMAGE_BASE_URL, FALLBACK_IMAGE } from '../services/movieService';
import { Star } from 'lucide-react-native';
import { useApp } from '../context/AppContext';

const MovieCard = ({ movie, width = 150 }) => {
  const navigation = useNavigation();
  const { isDarkMode } = useApp();
  
  const posterUrl = movie.poster_path 
    ? `${IMAGE_BASE_URL}${movie.poster_path}` 
    : FALLBACK_IMAGE;

  return (
    <TouchableOpacity 
      onPress={() => navigation.navigate('MovieDetails', { movie })}
      className="m-2 overflow-hidden rounded-2xl bg-black/5"
      style={{ width }}
    >
      <View className="relative">
        <Image 
          source={{ uri: posterUrl }} 
          className="h-56 w-full"
          resizeMode="cover"
        />
        <View className="absolute bottom-0 left-0 right-0 bg-black/60 p-2">
          <Text 
            className="text-xs font-bold text-white" 
            numberOfLines={1}
          >
            {movie.title}
          </Text>
          <View className="flex-row items-center mt-1">
            <Star size={10} color="#fbbf24" fill="#fbbf24" />
            <Text className="ml-1 text-[10px] text-slate-300">
              {movie.vote_average?.toFixed(1)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default MovieCard;
