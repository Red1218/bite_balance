export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      checklist_checks: {
        Row: {
          checked_date: string
          count: number | null
          created_at: string
          item_id: string
          note: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          checked_date: string
          count?: number | null
          created_at?: string
          item_id: string
          note?: string | null
          status?: string
          user_id: string
        }
        Update: {
          checked_date?: string
          count?: number | null
          created_at?: string
          item_id?: string
          note?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_checks_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "checklist_items"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_items: {
        Row: {
          archived_at: string | null
          category: string | null
          color: string
          created_at: string
          icon: string
          id: string
          interval_days: number | null
          kind: string
          name: string
          note: string | null
          per_week: number | null
          position: number
          reminder_times: string[]
          schedule: string
          target: number
          time_of_day: string
          unit: string | null
          user_id: string
          weekdays: number[]
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          category?: string | null
          color?: string
          created_at?: string
          icon?: string
          id?: string
          interval_days?: number | null
          kind?: string
          name: string
          note?: string | null
          per_week?: number | null
          position?: number
          reminder_times?: string[]
          schedule?: string
          target?: number
          time_of_day?: string
          unit?: string | null
          user_id: string
          weekdays?: number[]
        }
        Update: {
          archived_at?: string | null
          category?: string | null
          color?: string
          created_at?: string
          icon?: string
          id?: string
          interval_days?: number | null
          kind?: string
          name?: string
          note?: string | null
          per_week?: number | null
          position?: number
          reminder_times?: string[]
          schedule?: string
          target?: number
          time_of_day?: string
          unit?: string | null
          user_id?: string
          weekdays?: number[]
        }
        Relationships: []
      }
      daily_meals: {
        Row: {
          calcium: number | null
          calories: number
          carbs: number | null
          fat: number | null
          fiber: number | null
          grams: number | null
          id: string
          iron: number | null
          logged_at: string
          logged_date: string
          magnesium: number | null
          meal_time: string | null
          name: string
          potassium: number | null
          protein: number | null
          sodium: number | null
          source: string | null
          unit: string
          updated_at: string
          user_id: string
          vitamin_b12: number | null
          vitamin_c: number | null
          vitamin_d: number | null
          zinc: number | null
        }
        ComputedFields: never
        Insert: {
          calcium?: number | null
          calories: number
          carbs?: number | null
          fat?: number | null
          fiber?: number | null
          grams?: number | null
          id?: string
          iron?: number | null
          logged_at?: string
          logged_date?: string
          magnesium?: number | null
          meal_time?: string | null
          name: string
          potassium?: number | null
          protein?: number | null
          sodium?: number | null
          source?: string | null
          unit?: string
          updated_at?: string
          user_id: string
          vitamin_b12?: number | null
          vitamin_c?: number | null
          vitamin_d?: number | null
          zinc?: number | null
        }
        Update: {
          calcium?: number | null
          calories?: number
          carbs?: number | null
          fat?: number | null
          fiber?: number | null
          grams?: number | null
          id?: string
          iron?: number | null
          logged_at?: string
          logged_date?: string
          magnesium?: number | null
          meal_time?: string | null
          name?: string
          potassium?: number | null
          protein?: number | null
          sodium?: number | null
          source?: string | null
          unit?: string
          updated_at?: string
          user_id?: string
          vitamin_b12?: number | null
          vitamin_c?: number | null
          vitamin_d?: number | null
          zinc?: number | null
        }
        Relationships: []
      }
      exercise_names: {
        Row: {
          exercise_id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          exercise_id: string
          name: string
          user_id?: string
        }
        Update: {
          exercise_id?: string
          name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exercise_names_exercise_id_fkey"
            columns: ["exercise_id"]
            isOneToOne: false
            referencedRelation: "exercises"
            referencedColumns: ["id"]
          },
        ]
      }
      exercises: {
        Row: {
          body_part: string
          created_at: string
          equipment: string
          id: string
          kind: string
          name: string
          secondary: string[]
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body_part: string
          created_at?: string
          equipment: string
          id?: string
          kind: string
          name: string
          secondary?: string[]
          user_id?: string | null
        }
        Update: {
          body_part?: string
          created_at?: string
          equipment?: string
          id?: string
          kind?: string
          name?: string
          secondary?: string[]
          user_id?: string | null
        }
        Relationships: []
      }
      food_aliases: {
        Row: {
          alias: string
          food_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          food_id: string
          id?: string
        }
        Update: {
          alias?: string
          food_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_aliases_food_id_fkey"
            columns: ["food_id"]
            isOneToOne: false
            referencedRelation: "indian_foods"
            referencedColumns: ["id"]
          },
        ]
      }
      health_daily: {
        Row: {
          burned_kcal: number
          id: string
          logged_date: string
          steps: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          burned_kcal?: number
          id?: string
          logged_date: string
          steps?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          burned_kcal?: number
          id?: string
          logged_date?: string
          steps?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      indian_foods: {
        Row: {
          calcium: number | null
          calories: number
          carbs: number
          category: string
          created_at: string
          fat: number
          fiber: number
          id: string
          image_url: string | null
          iron: number | null
          is_verified: boolean
          magnesium: number | null
          name: string
          potassium: number | null
          protein: number
          serving_size: number
          serving_unit: string
          sodium: number | null
          user_id: string | null
          vitamin_b12: number | null
          vitamin_c: number | null
          vitamin_d: number | null
          zinc: number | null
        }
        ComputedFields: never
        Insert: {
          calcium?: number | null
          calories: number
          carbs: number
          category: string
          created_at?: string
          fat: number
          fiber?: number
          id?: string
          image_url?: string | null
          iron?: number | null
          is_verified?: boolean
          magnesium?: number | null
          name: string
          potassium?: number | null
          protein: number
          serving_size?: number
          serving_unit?: string
          sodium?: number | null
          user_id?: string | null
          vitamin_b12?: number | null
          vitamin_c?: number | null
          vitamin_d?: number | null
          zinc?: number | null
        }
        Update: {
          calcium?: number | null
          calories?: number
          carbs?: number
          category?: string
          created_at?: string
          fat?: number
          fiber?: number
          id?: string
          image_url?: string | null
          iron?: number | null
          is_verified?: boolean
          magnesium?: number | null
          name?: string
          potassium?: number | null
          protein?: number
          serving_size?: number
          serving_unit?: string
          sodium?: number | null
          user_id?: string | null
          vitamin_b12?: number | null
          vitamin_c?: number | null
          vitamin_d?: number | null
          zinc?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age: number | null
          created_at: string
          height: number | null
          id: string
          name: string | null
          updated_at: string
          user_id: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          created_at?: string
          height?: number | null
          id?: string
          name?: string | null
          updated_at?: string
          user_id: string
          weight?: number | null
        }
        Update: {
          age?: number | null
          created_at?: string
          height?: number | null
          id?: string
          name?: string | null
          updated_at?: string
          user_id?: string
          weight?: number | null
        }
        Relationships: []
      }
      routines: {
        Row: {
          created_at: string
          id: string
          items: NonNullable<Json>
          name: string
          position: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          name: string
          position?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          items?: NonNullable<Json>
          name?: string
          position?: number
          user_id?: string
        }
        Relationships: []
      }
      saved_meals: {
        Row: {
          calcium: number | null
          calories: number
          carbs: number | null
          created_at: string
          fat: number | null
          fiber: number | null
          id: string
          iron: number | null
          magnesium: number | null
          name: string
          notes: string | null
          potassium: number | null
          protein: number | null
          sodium: number | null
          tags: string[] | null
          updated_at: string
          user_id: string
          vitamin_b12: number | null
          vitamin_c: number | null
          vitamin_d: number | null
          zinc: number | null
        }
        ComputedFields: never
        Insert: {
          calcium?: number | null
          calories: number
          carbs?: number | null
          created_at?: string
          fat?: number | null
          fiber?: number | null
          id?: string
          iron?: number | null
          magnesium?: number | null
          name: string
          notes?: string | null
          potassium?: number | null
          protein?: number | null
          sodium?: number | null
          tags?: string[] | null
          updated_at?: string
          user_id: string
          vitamin_b12?: number | null
          vitamin_c?: number | null
          vitamin_d?: number | null
          zinc?: number | null
        }
        Update: {
          calcium?: number | null
          calories?: number
          carbs?: number | null
          created_at?: string
          fat?: number | null
          fiber?: number | null
          id?: string
          iron?: number | null
          magnesium?: number | null
          name?: string
          notes?: string | null
          potassium?: number | null
          protein?: number | null
          sodium?: number | null
          tags?: string[] | null
          updated_at?: string
          user_id?: string
          vitamin_b12?: number | null
          vitamin_c?: number | null
          vitamin_d?: number | null
          zinc?: number | null
        }
        Relationships: []
      }
      water_logs: {
        Row: {
          glasses: number
          id: string
          logged_date: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          glasses?: number
          id?: string
          logged_date?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          glasses?: number
          id?: string
          logged_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      weight_logs: {
        Row: {
          created_at: string
          id: string
          logged_date: string
          updated_at: string
          user_id: string
          weight_kg: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          logged_date?: string
          updated_at?: string
          user_id: string
          weight_kg: number
        }
        Update: {
          created_at?: string
          id?: string
          logged_date?: string
          updated_at?: string
          user_id?: string
          weight_kg?: number
        }
        Relationships: []
      }
      workout_sets: {
        Row: {
          created_at: string
          distance_km: number | null
          duration_s: number | null
          exercise_id: string
          id: string
          position: number
          reps: number | null
          set_no: number
          set_type: string
          user_id: string
          weight_kg: number | null
          workout_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distance_km?: number | null
          duration_s?: number | null
          exercise_id: string
          id?: string
          position: number
          reps?: number | null
          set_no: number
          set_type?: string
          user_id: string
          weight_kg?: number | null
          workout_id: string
        }
        Update: {
          created_at?: string
          distance_km?: number | null
          duration_s?: number | null
          exercise_id?: string
          id?: string
          position?: number
          reps?: number | null
          set_no?: number
          set_type?: string
          user_id?: string
          weight_kg?: number | null
          workout_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workout_sets_exercise_id_fkey"
            columns: ["exercise_id"]
            isOneToOne: false
            referencedRelation: "exercises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workout_sets_workout_id_fkey"
            columns: ["workout_id"]
            isOneToOne: false
            referencedRelation: "workouts"
            referencedColumns: ["id"]
          },
        ]
      }
      workouts: {
        Row: {
          created_at: string
          ended_at: string
          id: string
          name: string
          note: string | null
          routine_id: string | null
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at: string
          id?: string
          name: string
          note?: string | null
          routine_id?: string | null
          started_at: string
          user_id: string
        }
        Update: {
          created_at?: string
          ended_at?: string
          id?: string
          name?: string
          note?: string | null
          routine_id?: string | null
          started_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workouts_routine_id_fkey"
            columns: ["routine_id"]
            isOneToOne: false
            referencedRelation: "routines"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      search_foods: {
        Args: { search_query: string }
        Returns: {
          calcium: number | null
          calories: number
          carbs: number
          category: string
          created_at: string
          fat: number
          fiber: number
          id: string
          image_url: string | null
          iron: number | null
          is_verified: boolean
          magnesium: number | null
          name: string
          potassium: number | null
          protein: number
          serving_size: number
          serving_unit: string
          sodium: number | null
          user_id: string | null
          vitamin_b12: number | null
          vitamin_c: number | null
          vitamin_d: number | null
          zinc: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "indian_foods"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
