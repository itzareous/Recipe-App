import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Clock, Heart } from 'lucide-react-native';
import { Recipe } from '@/types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
  onPress: (recipe: Recipe) => void;
  onToggleSave: (recipeId: string) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const RecipeCard = memo(({ recipe, onPress, onToggleSave }: RecipeCardProps) => {
  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 300 });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = () => {
    onPress(recipe);
  };

  const handleToggleSave = () => {
    heartScale.value = withSpring(1.3, { damping: 10, stiffness: 400 }, () => {
      heartScale.value = withSpring(1, { damping: 10, stiffness: 400 });
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onToggleSave(recipe.id);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100';
      case 'Medium':
        return 'bg-yellow-100';
      case 'Hard':
        return 'bg-red-100';
      default:
        return 'bg-gray-100';
    }
  };

  const getDifficultyTextColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-700';
      case 'Medium':
        return 'text-yellow-700';
      case 'Hard':
        return 'text-red-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[cardStyle]}
      className="mb-6 mx-4 rounded-2xl overflow-hidden bg-white"
    >
      <View style={styles.shadowContainer}>
        {/* Hero Image with Gradient Overlay */}
        <View className="relative aspect-video">
          <Image
            source={{ uri: recipe.image }}
            style={styles.image}
            contentFit="cover"
            transition={300}
            placeholder={require('@/assets/images/partial-react-logo.png')}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.gradient}
          />

          {/* Save Button */}
          <Animated.View style={[styles.heartButton, heartStyle]}>
            <Pressable
              onPress={handleToggleSave}
              className="w-10 h-10 rounded-full bg-white/90 items-center justify-center"
            >
              <Heart
                size={20}
                color={recipe.isSaved ? '#ef4444' : '#6b7280'}
                fill={recipe.isSaved ? '#ef4444' : 'transparent'}
              />
            </Pressable>
          </Animated.View>

          {/* Metadata Badges */}
          <View style={styles.badgeContainer}>
            <View className="flex-row items-center bg-white/90 rounded-full px-3 py-1.5 mr-2">
              <Clock size={14} color="#6b7280" />
              <Text className="ml-1 text-xs font-medium text-gray-700">
                {recipe.cookingTime} min
              </Text>
            </View>
            <View className={`${getDifficultyColor(recipe.difficulty)} rounded-full px-3 py-1.5`}>
              <Text className={`text-xs font-medium ${getDifficultyTextColor(recipe.difficulty)}`}>
                {recipe.difficulty}
              </Text>
            </View>
          </View>
        </View>

        {/* Recipe Info */}
        <View className="p-4">
          <Text className="text-xl font-bold text-gray-900 mb-1" numberOfLines={2}>
            {recipe.title}
          </Text>
          <Text className="text-sm text-gray-500">{recipe.cuisine} Cuisine</Text>
        </View>
      </View>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  shadowContainer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  heartButton: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  badgeContainer: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
  },
});

RecipeCard.displayName = 'RecipeCard';
