export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          operationName?: string
          query?: string
          variables?: Json
          extensions?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      cycle: {
        Row: {
          created_at: string
          cycleName: string
          datePurchased: string
          harvestId: string | null
          id: string
          initialCapital: number
          isHarvested: boolean
          numberOfHeads: number
          ownerId: string
        }
        Insert: {
          created_at?: string
          cycleName: string
          datePurchased?: string
          harvestId?: string | null
          id?: string
          initialCapital: number
          isHarvested?: boolean
          numberOfHeads: number
          ownerId: string
        }
        Update: {
          created_at?: string
          cycleName?: string
          datePurchased?: string
          harvestId?: string | null
          id?: string
          initialCapital?: number
          isHarvested?: boolean
          numberOfHeads?: number
          ownerId?: string
        }
        Relationships: [
          {
            foreignKeyName: "cycle_harvestId_fkey"
            columns: ["harvestId"]
            isOneToOne: false
            referencedRelation: "harvest"
            referencedColumns: ["id"]
          },
        ]
      }
      expense: {
        Row: {
          created_at: string
          cycleId: string
          datePurchased: string
          description: string
          expenseName: string
          expenseType: Database["public"]["Enums"]["expense_type"]
          id: string
          ownerId: string
          quantity: number
          remarks: string | null
          totalAmount: number
        }
        Insert: {
          created_at?: string
          cycleId: string
          datePurchased?: string
          description: string
          expenseName: string
          expenseType: Database["public"]["Enums"]["expense_type"]
          id?: string
          ownerId: string
          quantity?: number
          remarks?: string | null
          totalAmount: number
        }
        Update: {
          created_at?: string
          cycleId?: string
          datePurchased?: string
          description?: string
          expenseName?: string
          expenseType?: Database["public"]["Enums"]["expense_type"]
          id?: string
          ownerId?: string
          quantity?: number
          remarks?: string | null
          totalAmount?: number
        }
        Relationships: [
          {
            foreignKeyName: "expense_cycleId_fkey"
            columns: ["cycleId"]
            isOneToOne: false
            referencedRelation: "cycle"
            referencedColumns: ["id"]
          },
        ]
      }
      harvest: {
        Row: {
          created_at: string
          cycleId: string
          dateHarvested: string
          id: string
          ownerId: string
          totalAmount: number
        }
        Insert: {
          created_at?: string
          cycleId: string
          dateHarvested?: string
          id?: string
          ownerId: string
          totalAmount: number
        }
        Update: {
          created_at?: string
          cycleId?: string
          dateHarvested?: string
          id?: string
          ownerId?: string
          totalAmount?: number
        }
        Relationships: [
          {
            foreignKeyName: "harvest_cycleId_fkey"
            columns: ["cycleId"]
            isOneToOne: false
            referencedRelation: "cycle"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      expense_type: "feeds" | "medicine" | "other"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      expense_type: ["feeds", "medicine", "other"],
    },
  },
} as const

