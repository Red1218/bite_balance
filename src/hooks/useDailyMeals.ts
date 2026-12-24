import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Tables, TablesInsert } from '@/integrations/supabase/types';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { useLocalToday } from '@/hooks/useHabits';
import { SavedMeal } from '@/hooks/useSavedMeals';
import { IndianFood } from '@/services/foodService';
import { fmtLocalDate } from '@/lib/utils';

// The table row as stored: macros/micros are null when left blank at logging time.
export type DailyMeal = Tables<'daily_meals'>;

export const useDailyMeals = () => {
  const [meals, setMeals] = useState<DailyMeal[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();
  const today = useLocalToday(); // reloads the list when the app is opened on a new day

  const fetchTodaysMeals = useCallback(async () => {
    if (!user) return;

    try {
      const today = fmtLocalDate(new Date());
      const { data, error } = await supabase
        .from('daily_meals')
        .select('*')
        .eq('user_id', user.id)
        .eq('logged_date', today)
        .order('logged_at', { ascending: false });

      if (error) throw error;
      setMeals(data || []);
    } catch (error) {
      console.error('Error fetching meals:', error);
      toast({
        title: 'Error',
        description: "Failed to load today's meals",
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [user, toast]);

  const updateMeal = async (id: string, updates: Partial<DailyMeal>) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('daily_meals')
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

      // Update local state
      setMeals((prev) =>
        prev.map((meal) => (meal.id === id ? { ...meal, ...updates } : meal))
      );

      toast({
        title: 'Success',
        description: 'Meal updated successfully',
      });
    } catch (error) {
      console.error('Error updating meal:', error);
      toast({
        title: 'Error',
        description: 'Failed to update meal',
        variant: 'destructive',
      });
    }
  };

  const deleteMeal = async (id: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('daily_meals')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

      // Update local state
      setMeals((prev) => prev.filter((meal) => meal.id !== id));

      toast({
        title: 'Success',
        description: 'Meal deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting meal:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete meal',
        variant: 'destructive',
      });
    }
  };

  // Inserts one row into today's log and refreshes the list. Returns the new row's id, so the
  // caller can confirm it and offer Undo; null when it failed (an error toast is shown here).
  const addToToday = async (row: Omit<TablesInsert<'daily_meals'>, 'user_id' | 'logged_date'>): Promise<string | null> => {
    if (!user) return null;

    try {
      const { data, error } = await supabase
        .from('daily_meals')
        .insert({ ...row, user_id: user.id, logged_date: fmtLocalDate(new Date()) })
        .select('id')
        .single();
      if (error) throw error;

      await fetchTodaysMeals();
      return data.id;
    } catch (error) {
      console.error('Error adding to today:', error);
      toast({ title: 'Error', description: `Failed to add ${row.name} to today`, variant: 'destructive' });
      return null;
    }
  };

  const addMealFromSaved = (savedMeal: SavedMeal, mealTime: string = 'snack') =>
    addToToday({
      name: savedMeal.name,
      calories: savedMeal.calories,
      protein: savedMeal.protein || 0,
      carbs: savedMeal.carbs || 0,
      fat: savedMeal.fat || 0,
      fiber: savedMeal.fiber || 0,
      vitamin_c: savedMeal.vitamin_c || 0,
      vitamin_d: savedMeal.vitamin_d || 0,
      vitamin_b12: savedMeal.vitamin_b12 || 0,
      iron: savedMeal.iron || 0,
      calcium: savedMeal.calcium || 0,
      potassium: savedMeal.potassium || 0,
      sodium: savedMeal.sodium || 0,
      magnesium: savedMeal.magnesium || 0,
      zinc: savedMeal.zinc || 0,
      meal_time: mealTime,
    });

  const addFoodFromSaved = (food: IndianFood, mealTime: string = 'snack') =>
    addToToday({
      name: food.name,
      grams: food.serving_size ?? null,
      unit: food.serving_unit || 'g',
      calories: food.calories,
      protein: food.protein || 0,
      carbs: food.carbs || 0,
      fat: food.fat || 0,
      fiber: food.fiber || 0,
      vitamin_c: food.vitamin_c || 0,
      vitamin_d: food.vitamin_d || 0,
      vitamin_b12: food.vitamin_b12 || 0,
      iron: food.iron || 0,
      calcium: food.calcium || 0,
      potassium: food.potassium || 0,
      sodium: food.sodium || 0,
      magnesium: food.magnesium || 0,
      zinc: food.zinc || 0,
      meal_time: mealTime,
    });

  // Calculate totals
  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + (meal.calories || 0),
      protein: acc.protein + (meal.protein || 0),
      carbs: acc.carbs + (meal.carbs || 0),
      fat: acc.fat + (meal.fat || 0),
      fiber: acc.fiber + (meal.fiber || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  useEffect(() => {
    fetchTodaysMeals();
  }, [fetchTodaysMeals, today]);

  return {
    meals,
    loading,
    totals,
    updateMeal,
    deleteMeal,
    addMealFromSaved,
    addFoodFromSaved,
    refetch: fetchTodaysMeals,
  };
};
