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
      carts: {
        Row: {
          created_at: string
          id: string
          quantity: number | null
          sku_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          quantity?: number | null
          sku_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          quantity?: number | null
          sku_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "Carts_skuId_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "product_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          icon: string | null
          id: number
          path: string | null
          title: string | null
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id?: number
          path?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: number
          path?: string | null
          title?: string | null
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          path: string
          title: string
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id: string
          path?: string
          title: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          path?: string
          title?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          quantity: number
          sku_id: string
          snapshot_image: string
          snapshot_price: number
          snapshot_product_title: string
          snapshot_title: string
          snapshot_weight: string
        }
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          quantity?: number
          sku_id: string
          snapshot_image: string
          snapshot_price?: number
          snapshot_product_title?: string
          snapshot_title?: string
          snapshot_weight?: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          quantity?: number
          sku_id?: string
          snapshot_image?: string
          snapshot_price?: number
          snapshot_product_title?: string
          snapshot_title?: string
          snapshot_weight?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_items_orderId_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_skuId_fkey"
            columns: ["sku_id"]
            isOneToOne: false
            referencedRelation: "product_skus"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          id: string
          name: string | null
          note: string | null
          order_no: string | null
          order_price: number | null
          payment_method: string | null
          payment_status: string | null
          phone: string | null
          shipping_status: string | null
        }
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          note?: string | null
          order_no?: string | null
          order_price?: number | null
          payment_method?: string | null
          payment_status?: string | null
          phone?: string | null
          shipping_status?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          note?: string | null
          order_no?: string | null
          order_price?: number | null
          payment_method?: string | null
          payment_status?: string | null
          phone?: string | null
          shipping_status?: string | null
        }
        Relationships: []
      }
      product_event_join: {
        Row: {
          event_id: string
          product_id: string
          sub_event_id: string | null
        }
        Insert: {
          event_id: string
          product_id: string
          sub_event_id?: string | null
        }
        Update: {
          event_id?: string
          product_id?: string
          sub_event_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_event_join_eventId_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_event_join_productId_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_skus: {
        Row: {
          created_at: string
          dimensions: string[] | null
          id: string
          price: number
          product_id: string
          sold_count: number | null
          stock: number
          title: string
          weight: string | null
        }
        Insert: {
          created_at?: string
          dimensions?: string[] | null
          id?: string
          price: number
          product_id?: string
          sold_count?: number | null
          stock: number
          title: string
          weight?: string | null
        }
        Update: {
          created_at?: string
          dimensions?: string[] | null
          id?: string
          price?: number
          product_id?: string
          sold_count?: number | null
          stock?: number
          title?: string
          weight?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_skus_productId_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_sub_event_join: {
        Row: {
          created_at: string
          product_id: string
          sub_event_id: string
        }
        Insert: {
          created_at?: string
          product_id: string
          sub_event_id: string
        }
        Update: {
          created_at?: string
          product_id?: string
          sub_event_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_sub_event_join_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_sub_event_join_sub_event_id_fkey"
            columns: ["sub_event_id"]
            isOneToOne: false
            referencedRelation: "sub_event"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: number | null
          created_at: string
          description: string[] | null
          id: string
          main_image: string | null
          notices: string[] | null
          spec: Json | null
          sub_category_id: number | null
          sub_images: string[] | null
          tag_id: number | null
          title: string
        }
        Insert: {
          category_id?: number | null
          created_at?: string
          description?: string[] | null
          id?: string
          main_image?: string | null
          notices?: string[] | null
          spec?: Json | null
          sub_category_id?: number | null
          sub_images?: string[] | null
          tag_id?: number | null
          title: string
        }
        Update: {
          category_id?: number | null
          created_at?: string
          description?: string[] | null
          id?: string
          main_image?: string | null
          notices?: string[] | null
          spec?: Json | null
          sub_category_id?: number | null
          sub_images?: string[] | null
          tag_id?: number | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_sub_category_id_fkey"
            columns: ["sub_category_id"]
            isOneToOne: false
            referencedRelation: "sub_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      sub_categories: {
        Row: {
          created_at: string
          id: number
          parent_id: number | null
          path: string | null
          title: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          parent_id?: number | null
          path?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          parent_id?: number | null
          path?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subCategories_parentId_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      sub_event: {
        Row: {
          created_at: string
          id: string
          parent_id: string | null
          path: string
          title: string
        }
        Insert: {
          created_at?: string
          id?: string
          parent_id?: string | null
          path?: string
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          parent_id?: string | null
          path?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "sub_event_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          created_at: string
          id: number
          label: string
        }
        Insert: {
          created_at?: string
          id?: number
          label: string
        }
        Update: {
          created_at?: string
          id?: number
          label?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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
  public: {
    Enums: {},
  },
} as const
