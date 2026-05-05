import React from 'react';
import { View, Text } from 'react-native';
import { useApp } from '../context/AppContext';

const SectionHeader = ({ title }) => {
  const { isDarkMode } = useApp();
  
  return (
    <View className="px-4 py-2">
      <Text className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </Text>
    </View>
  );
};

export default SectionHeader;
