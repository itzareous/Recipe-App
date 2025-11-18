import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Search } from 'lucide-react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  scrollY: Animated.SharedValue<number>;
}

export const SearchBar = ({ value, onChangeText, scrollY }: SearchBarProps) => {
  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, 50],
      [1, 0],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollY.value,
      [0, 50],
      [0, -20],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View className="mx-4 mt-2 mb-3 bg-gray-100 rounded-2xl flex-row items-center px-4 py-3">
        <Search size={20} color="#9ca3af" />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Search recipes..."
          placeholderTextColor="#9ca3af"
          className="flex-1 ml-3 text-base text-gray-900"
          style={styles.input}
        />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    paddingTop: 8,
  },
  input: {
    fontFamily: 'System',
  },
});
