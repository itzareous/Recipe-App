import React, { useState, useCallback, useMemo } from 'react';
import { View, FlatList, RefreshControl, StatusBar, StyleSheet } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { RecipeCard } from '@/components/RecipeCard';
import { SearchBar } from '@/components/SearchBar';
import { FilterChips } from '@/components/FilterChips';
import { mockRecipes } from '@/data/mockRecipes';
import { Recipe, FilterType } from '@/types/recipe';

const FILTERS: FilterType[] = ['All', 'Easy', 'Medium', 'Hard', 'Italian', 'Asian', 'Mexican', 'American'];

export default function HomeScreen() {
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('All');
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useSharedValue(0);

  const filteredRecipes = useMemo(() => {
    let filtered = recipes;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((recipe) =>
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedFilter !== 'All') {
      if (['Easy', 'Medium', 'Hard'].includes(selectedFilter)) {
        filtered = filtered.filter((recipe) => recipe.difficulty === selectedFilter);
      } else {
        filtered = filtered.filter((recipe) => recipe.cuisine === selectedFilter);
      }
    }

    return filtered;
  }, [recipes, searchQuery, selectedFilter]);

  const handleRecipePress = useCallback((recipe: Recipe) => {
    console.log('Recipe pressed:', recipe.title);
    // Navigate to recipe detail screen
  }, []);

  const handleToggleSave = useCallback((recipeId: string) => {
    setRecipes((prev) =>
      prev.map((recipe) =>
        recipe.id === recipeId ? { ...recipe, isSaved: !recipe.isSaved } : recipe
      )
    );
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Recipe }) => (
      <RecipeCard recipe={item} onPress={handleRecipePress} onToggleSave={handleToggleSave} />
    ),
    [handleRecipePress, handleToggleSave]
  );

  const keyExtractor = useCallback((item: Recipe) => item.id, []);

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} scrollY={scrollY} />
      
      <FilterChips
        filters={FILTERS}
        selectedFilter={selectedFilter}
        onSelectFilter={setSelectedFilter}
      />

      <FlatList
        data={filteredRecipes}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onScroll={(event) => {
          scrollY.value = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#10b981"
            colors={['#10b981']}
          />
        }
        removeClippedSubviews={true}
        maxToRenderPerBatch={5}
        windowSize={10}
        initialNumToRender={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingTop: 8,
    paddingBottom: 24,
  },
});
