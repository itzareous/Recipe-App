import React, { memo } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { FilterType } from '@/types/recipe';

interface FilterChipsProps {
  filters: FilterType[];
  selectedFilter: FilterType;
  onSelectFilter: (filter: FilterType) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const FilterChip = memo(
  ({
    filter,
    isSelected,
    onPress,
  }: {
    filter: FilterType;
    isSelected: boolean;
    onPress: () => void;
  }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.95, { damping: 15, stiffness: 400 });
    };

    const handlePressOut = () => {
      scale.value = withSpring(1, { damping: 15, stiffness: 400 });
    };

    const handlePress = () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    };

    return (
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        style={[animatedStyle]}
        className={`mr-3 px-5 py-2.5 rounded-full ${
          isSelected ? 'bg-emerald-600' : 'bg-gray-100'
        }`}
      >
        <Text
          className={`text-sm font-semibold ${
            isSelected ? 'text-white' : 'text-gray-700'
          }`}
        >
          {filter}
        </Text>
      </AnimatedPressable>
    );
  }
);

FilterChip.displayName = 'FilterChip';

export const FilterChips = memo(
  ({ filters, selectedFilter, onSelectFilter }: FilterChipsProps) => {
    return (
      <View className="bg-white pb-4">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {filters.map((filter) => (
            <FilterChip
              key={filter}
              filter={filter}
              isSelected={selectedFilter === filter}
              onPress={() => onSelectFilter(filter)}
            />
          ))}
        </ScrollView>
      </View>
    );
  }
);

FilterChips.displayName = 'FilterChips';
