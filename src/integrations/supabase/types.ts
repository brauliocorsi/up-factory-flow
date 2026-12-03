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
      app_settings: {
        Row: {
          daily_minutes: number
          id: number
          identification_mode: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          daily_minutes?: number
          id?: number
          identification_mode?: string
          updated_at?: string
        }
        Update: {
          daily_minutes?: number
          id?: number
          identification_mode?: string
          updated_at?: string
        }
        Relationships: []
      }
      coli_count_declarations: {
        Row: {
          colis: number
          created_at: string
          id: string
          model_id: string
          names: string | null
          note: string | null
          operator_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          colis: number
          created_at?: string
          id?: string
          model_id: string
          names?: string | null
          note?: string | null
          operator_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          colis?: number
          created_at?: string
          id?: string
          model_id?: string
          names?: string | null
          note?: string | null
          operator_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coli_count_declarations_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coli_count_declarations_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "v_stage_time_summary"
            referencedColumns: ["model_id"]
          },
        ]
      }
      coli_stage_time_logs: {
        Row: {
          created_at: string
          event: string
          event_at: string
          id: string
          operator_id: string | null
          order_coli_id: string | null
          order_coli_stage_id: string
          order_id: string | null
          stage: Database["public"]["Enums"]["production_stage"] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event: string
          event_at?: string
          id?: string
          operator_id?: string | null
          order_coli_id?: string | null
          order_coli_stage_id: string
          order_id?: string | null
          stage?: Database["public"]["Enums"]["production_stage"] | null
        }
        Update: {
          created_at?: string
          event?: string
          event_at?: string
          id?: string
          operator_id?: string | null
          order_coli_id?: string | null
          order_coli_stage_id?: string
          order_id?: string | null
          stage?: Database["public"]["Enums"]["production_stage"] | null
        }
        Relationships: [
          {
            foreignKeyName: "coli_stage_time_logs_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coli_stage_time_logs_order_coli_stage_id_fkey"
            columns: ["order_coli_stage_id"]
            isOneToOne: false
            referencedRelation: "order_coli_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      coli_stage_work_intervals: {
        Row: {
          created_at: string
          ended_at: string
          id: string
          operator_id: string | null
          order_coli_id: string | null
          order_coli_stage_id: string
          order_id: string | null
          seconds: number
          stage: Database["public"]["Enums"]["production_stage"] | null
          started_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at: string
          id?: string
          operator_id?: string | null
          order_coli_id?: string | null
          order_coli_stage_id: string
          order_id?: string | null
          seconds: number
          stage?: Database["public"]["Enums"]["production_stage"] | null
          started_at: string
        }
        Update: {
          created_at?: string
          ended_at?: string
          id?: string
          operator_id?: string | null
          order_coli_id?: string | null
          order_coli_stage_id?: string
          order_id?: string | null
          seconds?: number
          stage?: Database["public"]["Enums"]["production_stage"] | null
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coli_stage_work_intervals_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coli_stage_work_intervals_order_coli_stage_id_fkey"
            columns: ["order_coli_stage_id"]
            isOneToOne: false
            referencedRelation: "order_coli_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      covers: {
        Row: {
          active: boolean
          code: string
          color_code: string | null
          created_at: string
          fabric_ref_code: string | null
          fabric_type_code: string | null
          id: string
          location: string | null
          measure_code: string | null
          min_quantity: number
          model_code: string | null
          name: string
          quantity: number
          reserved: number
          state: string
          structure_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          color_code?: string | null
          created_at?: string
          fabric_ref_code?: string | null
          fabric_type_code?: string | null
          id?: string
          location?: string | null
          measure_code?: string | null
          min_quantity?: number
          model_code?: string | null
          name: string
          quantity?: number
          reserved?: number
          state?: string
          structure_code?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          color_code?: string | null
          created_at?: string
          fabric_ref_code?: string | null
          fabric_type_code?: string | null
          id?: string
          location?: string | null
          measure_code?: string | null
          min_quantity?: number
          model_code?: string | null
          name?: string
          quantity?: number
          reserved?: number
          state?: string
          structure_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      erp_inbound_events: {
        Row: {
          event_id: string
          line_id: string
          payload: NonNullable<Json>
          payload_hash: string
          received_at: string
          sale_id: string
          source_system: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          line_id: string
          payload: NonNullable<Json>
          payload_hash: string
          received_at?: string
          sale_id: string
          source_system: string
        }
        Update: {
          event_id?: string
          line_id?: string
          payload?: NonNullable<Json>
          payload_hash?: string
          received_at?: string
          sale_id?: string
          source_system?: string
        }
        Relationships: []
      }
      erp_integration_settings: {
        Row: {
          id: number
          last_ack_at: string | null
          last_run_at: string | null
          last_run_summary: string | null
          updated_at: string
          worker_enabled: boolean
          worker_enabled_at: string | null
          worker_enabled_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          last_ack_at?: string | null
          last_run_at?: string | null
          last_run_summary?: string | null
          updated_at?: string
          worker_enabled?: boolean
          worker_enabled_at?: string | null
          worker_enabled_by?: string | null
        }
        Update: {
          id?: number
          last_ack_at?: string | null
          last_run_at?: string | null
          last_run_summary?: string | null
          updated_at?: string
          worker_enabled?: boolean
          worker_enabled_at?: string | null
          worker_enabled_by?: string | null
        }
        Relationships: []
      }
      erp_order_links: {
        Row: {
          created_at: string
          customization: Json | null
          description: string
          first_event_id: string
          id: string
          line_id: string
          line_quantity: number
          mapping_status: string
          order_id: string
          payload_hash: string
          product_code: string | null
          product_id: string
          sale_id: string
          sale_number: string
          source_system: string
          unit_index: number
          validated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customization?: Json | null
          description: string
          first_event_id: string
          id?: string
          line_id: string
          line_quantity: number
          mapping_status: string
          order_id: string
          payload_hash: string
          product_code?: string | null
          product_id: string
          sale_id: string
          sale_number: string
          source_system: string
          unit_index: number
          validated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          created_at?: string
          customization?: Json | null
          description?: string
          first_event_id?: string
          id?: string
          line_id?: string
          line_quantity?: number
          mapping_status?: string
          order_id?: string
          payload_hash?: string
          product_code?: string | null
          product_id?: string
          sale_id?: string
          sale_number?: string
          source_system?: string
          unit_index?: number
          validated_at?: string | null
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "erp_order_links_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      erp_outbox: {
        Row: {
          acked_at: string | null
          attempts: number
          created_at: string
          event_id: string
          event_status: string
          last_attempt_at: string | null
          last_error: string | null
          last_response_code: number | null
          lease_expires_at: string | null
          lease_owner: string | null
          link_id: string
          next_attempt_at: string
          occurred_at: string
          order_id: string
          payload: NonNullable<Json>
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acked_at?: string | null
          attempts?: number
          created_at?: string
          event_id?: string
          event_status: string
          last_attempt_at?: string | null
          last_error?: string | null
          last_response_code?: number | null
          lease_expires_at?: string | null
          lease_owner?: string | null
          link_id: string
          next_attempt_at?: string
          occurred_at: string
          order_id: string
          payload: NonNullable<Json>
          state?: string
          updated_at?: string
        }
        Update: {
          acked_at?: string | null
          attempts?: number
          created_at?: string
          event_id?: string
          event_status?: string
          last_attempt_at?: string | null
          last_error?: string | null
          last_response_code?: number | null
          lease_expires_at?: string | null
          lease_owner?: string | null
          link_id?: string
          next_attempt_at?: string
          occurred_at?: string
          order_id?: string
          payload?: NonNullable<Json>
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "erp_outbox_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "erp_order_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "erp_outbox_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      erp_product_map: {
        Row: {
          active: boolean
          created_at: string
          fabric_ref_tec: string | null
          measure: string | null
          model_id: string | null
          notes: string | null
          product_code: string | null
          product_id: string
          structure_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          fabric_ref_tec?: string | null
          measure?: string | null
          model_id?: string | null
          notes?: string | null
          product_code?: string | null
          product_id: string
          structure_type?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          fabric_ref_tec?: string | null
          measure?: string | null
          model_id?: string | null
          notes?: string | null
          product_code?: string | null
          product_id?: string
          structure_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "erp_product_map_fabric_ref_tec_fkey"
            columns: ["fabric_ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_availability"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "erp_product_map_fabric_ref_tec_fkey"
            columns: ["fabric_ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_catalog"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "erp_product_map_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "erp_product_map_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "v_stage_time_summary"
            referencedColumns: ["model_id"]
          },
        ]
      }
      fabric_catalog: {
        Row: {
          active: boolean
          collection: string
          color: string | null
          color_code: string | null
          created_at: string
          fabric_code6: string | null
          fabric_type: string
          location: string | null
          meters: number
          min_meters: number
          name: string
          needs_review: string | null
          price_class: string | null
          ref_tec: string
          supplier_number: string | null
          supplier_ref: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          collection: string
          color?: string | null
          color_code?: string | null
          created_at?: string
          fabric_code6?: string | null
          fabric_type: string
          location?: string | null
          meters?: number
          min_meters?: number
          name: string
          needs_review?: string | null
          price_class?: string | null
          ref_tec: string
          supplier_number?: string | null
          supplier_ref?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          collection?: string
          color?: string | null
          color_code?: string | null
          created_at?: string
          fabric_code6?: string | null
          fabric_type?: string
          location?: string | null
          meters?: number
          min_meters?: number
          name?: string
          needs_review?: string | null
          price_class?: string | null
          ref_tec?: string
          supplier_number?: string | null
          supplier_ref?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      fabric_consumptions: {
        Row: {
          color_code: string | null
          created_at: string
          fabric_ref_code: string | null
          id: string
          meters: number
          operator_id: string | null
          order_id: string
          ref_tec: string | null
          reverted_at: string | null
          reverted_by: string | null
          roll_id: string | null
        }
        ComputedFields: never
        Insert: {
          color_code?: string | null
          created_at?: string
          fabric_ref_code?: string | null
          id?: string
          meters: number
          operator_id?: string | null
          order_id: string
          ref_tec?: string | null
          reverted_at?: string | null
          reverted_by?: string | null
          roll_id?: string | null
        }
        Update: {
          color_code?: string | null
          created_at?: string
          fabric_ref_code?: string | null
          id?: string
          meters?: number
          operator_id?: string | null
          order_id?: string
          ref_tec?: string | null
          reverted_at?: string | null
          reverted_by?: string | null
          roll_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fabric_consumptions_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fabric_consumptions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fabric_consumptions_ref_tec_fkey"
            columns: ["ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_availability"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "fabric_consumptions_ref_tec_fkey"
            columns: ["ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_catalog"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "fabric_consumptions_roll_id_fkey"
            columns: ["roll_id"]
            isOneToOne: false
            referencedRelation: "fabric_rolls"
            referencedColumns: ["id"]
          },
        ]
      }
      fabric_rolls: {
        Row: {
          active: boolean
          color_code: string | null
          created_at: string
          fabric_ref_code: string | null
          id: string
          location: string | null
          meters: number
          min_meters: number
          name: string
          ref_tec: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          color_code?: string | null
          created_at?: string
          fabric_ref_code?: string | null
          id?: string
          location?: string | null
          meters?: number
          min_meters?: number
          name: string
          ref_tec?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          color_code?: string | null
          created_at?: string
          fabric_ref_code?: string | null
          id?: string
          location?: string | null
          meters?: number
          min_meters?: number
          name?: string
          ref_tec?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fabric_rolls_ref_tec_fkey"
            columns: ["ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_availability"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "fabric_rolls_ref_tec_fkey"
            columns: ["ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_catalog"
            referencedColumns: ["ref_tec"]
          },
        ]
      }
      fabrics: {
        Row: {
          active: boolean
          color_code: string | null
          created_at: string
          fabric_ref_code: string
          fabric_type_code: string
          ref_tec: string
          supplier_ref: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          color_code?: string | null
          created_at?: string
          fabric_ref_code: string
          fabric_type_code: string
          ref_tec: string
          supplier_ref: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          color_code?: string | null
          created_at?: string
          fabric_ref_code?: string
          fabric_type_code?: string
          ref_tec?: string
          supplier_ref?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fabrics_color_code_fkey"
            columns: ["color_code"]
            isOneToOne: false
            referencedRelation: "ref_colors"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "fabrics_fabric_ref_code_fkey"
            columns: ["fabric_ref_code"]
            isOneToOne: false
            referencedRelation: "ref_fabric_refs"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "fabrics_fabric_type_code_fkey"
            columns: ["fabric_type_code"]
            isOneToOne: false
            referencedRelation: "ref_fabric_types"
            referencedColumns: ["code"]
          },
        ]
      }
      finished_goods: {
        Row: {
          barcode: string | null
          created_at: string
          id: string
          order_id: string | null
          product_code: string | null
          quantity: number
          ready_for_transfer: boolean
          status: string
          transferred_at: string | null
        }
        ComputedFields: never
        Insert: {
          barcode?: string | null
          created_at?: string
          id?: string
          order_id?: string | null
          product_code?: string | null
          quantity?: number
          ready_for_transfer?: boolean
          status?: string
          transferred_at?: string | null
        }
        Update: {
          barcode?: string | null
          created_at?: string
          id?: string
          order_id?: string | null
          product_code?: string | null
          quantity?: number
          ready_for_transfer?: boolean
          status?: string
          transferred_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "finished_goods_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      floor_calls: {
        Row: {
          created_at: string
          from_operator_id: string | null
          id: string
          kind: string
          message: string | null
          reason: string | null
          stage: string | null
          status: string
          to_operator_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_operator_id?: string | null
          id?: string
          kind: string
          message?: string | null
          reason?: string | null
          stage?: string | null
          status?: string
          to_operator_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          from_operator_id?: string | null
          id?: string
          kind?: string
          message?: string | null
          reason?: string | null
          stage?: string | null
          status?: string
          to_operator_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "floor_calls_from_operator_id_fkey"
            columns: ["from_operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "floor_calls_to_operator_id_fkey"
            columns: ["to_operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
        ]
      }
      import_batches: {
        Row: {
          created_at: string
          created_count: number
          file_hash: string | null
          id: string
          intent_id: string
          result: Json | null
          rows_count: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_count?: number
          file_hash?: string | null
          id?: string
          intent_id: string
          result?: Json | null
          rows_count?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_count?: number
          file_hash?: string | null
          id?: string
          intent_id?: string
          result?: Json | null
          rows_count?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      import_mappings: {
        Row: {
          created_at: string
          id: string
          mapping: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mapping: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          mapping?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      model_packages: {
        Row: {
          created_at: string
          id: string
          model_id: string
          package_name: string
          package_number: number
          package_total: number
          structure_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          model_id: string
          package_name: string
          package_number: number
          package_total: number
          structure_type?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          model_id?: string
          package_name?: string
          package_number?: number
          package_total?: number
          structure_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "model_packages_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "model_packages_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "v_stage_time_summary"
            referencedColumns: ["model_id"]
          },
        ]
      }
      model_structures: {
        Row: {
          created_at: string
          model_id: string
          structure_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          model_id: string
          structure_id: string
        }
        Update: {
          created_at?: string
          model_id?: string
          structure_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "model_structures_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "model_structures_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "v_stage_time_summary"
            referencedColumns: ["model_id"]
          },
          {
            foreignKeyName: "model_structures_structure_id_fkey"
            columns: ["structure_id"]
            isOneToOne: false
            referencedRelation: "ref_structures"
            referencedColumns: ["id"]
          },
        ]
      }
      models: {
        Row: {
          active: boolean
          category_id: string | null
          code: string
          created_at: string
          id: string
          laminate_standard: boolean
          meters_per_unit: number | null
          name: string
          retired: boolean
          sofa_family_code: string | null
          structure_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category_id?: string | null
          code: string
          created_at?: string
          id?: string
          laminate_standard?: boolean
          meters_per_unit?: number | null
          name: string
          retired?: boolean
          sofa_family_code?: string | null
          structure_code?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          category_id?: string | null
          code?: string
          created_at?: string
          id?: string
          laminate_standard?: boolean
          meters_per_unit?: number | null
          name?: string
          retired?: boolean
          sofa_family_code?: string | null
          structure_code?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "models_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "ref_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "models_sofa_family_code_fkey"
            columns: ["sofa_family_code"]
            isOneToOne: false
            referencedRelation: "ref_sofa_families"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "models_structure_code_fkey"
            columns: ["structure_code"]
            isOneToOne: false
            referencedRelation: "ref_structures"
            referencedColumns: ["code"]
          },
        ]
      }
      operator_stages: {
        Row: {
          created_at: string
          id: string
          operator_id: string
          stage: Database["public"]["Enums"]["production_stage"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          operator_id: string
          stage: Database["public"]["Enums"]["production_stage"]
        }
        Update: {
          created_at?: string
          id?: string
          operator_id?: string
          stage?: Database["public"]["Enums"]["production_stage"]
        }
        Relationships: [
          {
            foreignKeyName: "operator_stages_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
        ]
      }
      operators: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          is_leader: boolean
          name: string
          role: string | null
          user_id: string | null
          assert_operator_is_session: undefined | null
          assert_picking_actor: undefined | null
        }
        ComputedFields: "assert_operator_is_session" | "assert_picking_actor"
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          is_leader?: boolean
          name: string
          role?: string | null
          user_id?: string | null
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          is_leader?: boolean
          name?: string
          role?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      order_coli_stages: {
        Row: {
          created_at: string
          finished_at: string | null
          id: string
          is_paused: boolean
          last_resume_at: string | null
          notes: string | null
          operator_id: string | null
          order_coli_id: string
          order_id: string
          pause_started_at: string | null
          paused_seconds: number
          productive_seconds: number
          stage: Database["public"]["Enums"]["production_stage"]
          started_at: string | null
          status: Database["public"]["Enums"]["stage_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          finished_at?: string | null
          id?: string
          is_paused?: boolean
          last_resume_at?: string | null
          notes?: string | null
          operator_id?: string | null
          order_coli_id: string
          order_id: string
          pause_started_at?: string | null
          paused_seconds?: number
          productive_seconds?: number
          stage: Database["public"]["Enums"]["production_stage"]
          started_at?: string | null
          status?: Database["public"]["Enums"]["stage_status"]
        }
        Update: {
          created_at?: string
          finished_at?: string | null
          id?: string
          is_paused?: boolean
          last_resume_at?: string | null
          notes?: string | null
          operator_id?: string | null
          order_coli_id?: string
          order_id?: string
          pause_started_at?: string | null
          paused_seconds?: number
          productive_seconds?: number
          stage?: Database["public"]["Enums"]["production_stage"]
          started_at?: string | null
          status?: Database["public"]["Enums"]["stage_status"]
        }
        Relationships: [
          {
            foreignKeyName: "order_coli_stages_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_coli_stages_order_coli_id_fkey"
            columns: ["order_coli_id"]
            isOneToOne: false
            referencedRelation: "order_colis"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_coli_stages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_colis: {
        Row: {
          coli_barcode: string
          coli_name: string
          coli_number: number
          created_at: string
          id: string
          order_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          coli_barcode: string
          coli_name: string
          coli_number: number
          created_at?: string
          id?: string
          order_id: string
          status?: string
        }
        Update: {
          coli_barcode?: string
          coli_name?: string
          coli_number?: number
          created_at?: string
          id?: string
          order_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_colis_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_stages: {
        Row: {
          check_valid: boolean
          duration_minutes: number | null
          finished_at: string | null
          id: string
          is_paused: boolean
          is_rework: boolean
          notes: string | null
          operator_id: string | null
          order_id: string
          paused_seconds: number
          production_mode: string
          productive_seconds: number
          rework_count: number
          rework_seconds: number
          stage: Database["public"]["Enums"]["production_stage"]
          started_at: string | null
          status: Database["public"]["Enums"]["stage_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          check_valid?: boolean
          duration_minutes?: number | null
          finished_at?: string | null
          id?: string
          is_paused?: boolean
          is_rework?: boolean
          notes?: string | null
          operator_id?: string | null
          order_id: string
          paused_seconds?: number
          production_mode?: string
          productive_seconds?: number
          rework_count?: number
          rework_seconds?: number
          stage: Database["public"]["Enums"]["production_stage"]
          started_at?: string | null
          status?: Database["public"]["Enums"]["stage_status"]
          updated_at?: string
        }
        Update: {
          check_valid?: boolean
          duration_minutes?: number | null
          finished_at?: string | null
          id?: string
          is_paused?: boolean
          is_rework?: boolean
          notes?: string | null
          operator_id?: string | null
          order_id?: string
          paused_seconds?: number
          production_mode?: string
          productive_seconds?: number
          rework_count?: number
          rework_seconds?: number
          stage?: Database["public"]["Enums"]["production_stage"]
          started_at?: string | null
          status?: Database["public"]["Enums"]["stage_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_stages_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_stages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      pause_reasons: {
        Row: {
          active: boolean
          created_at: string
          id: string
          label: string
          requires_note: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          label: string
          requires_note?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          label?: string
          requires_note?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      picking_dispatches: {
        Row: {
          batch_id: string
          confirmed_at: string | null
          created_at: string
          dispatched_at: string
          id: string
          operator_id: string | null
          order_id: string
          response_body: string | null
          response_code: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          confirmed_at?: string | null
          created_at?: string
          dispatched_at?: string
          id?: string
          operator_id?: string | null
          order_id: string
          response_body?: string | null
          response_code?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          batch_id?: string
          confirmed_at?: string | null
          created_at?: string
          dispatched_at?: string
          id?: string
          operator_id?: string | null
          order_id?: string
          response_body?: string | null
          response_code?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "picking_dispatches_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "picking_dispatches_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      product_recipe: {
        Row: {
          category_code: string
          cover_required: boolean
          created_at: string
          foam_description: string | null
          id: string
          measure_code: string
          meters_per_unit: number | null
          model_code: string
          notes: string | null
          shell_id: string | null
          structure_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_code: string
          cover_required?: boolean
          created_at?: string
          foam_description?: string | null
          id?: string
          measure_code: string
          meters_per_unit?: number | null
          model_code: string
          notes?: string | null
          shell_id?: string | null
          structure_code: string
          updated_at?: string
        }
        Update: {
          category_code?: string
          cover_required?: boolean
          created_at?: string
          foam_description?: string | null
          id?: string
          measure_code?: string
          meters_per_unit?: number | null
          model_code?: string
          notes?: string | null
          shell_id?: string | null
          structure_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_recipe_shell_id_fkey"
            columns: ["shell_id"]
            isOneToOne: false
            referencedRelation: "shells"
            referencedColumns: ["id"]
          },
        ]
      }
      production_orders: {
        Row: {
          barcode: string | null
          code_status: string | null
          color: string | null
          created_at: string
          created_by: string | null
          customer_order: string | null
          customization: string | null
          due_date: string | null
          entry_date: string | null
          fabric_ref: string | null
          fabric_ref_tec: string | null
          fabric_type: string | null
          finishing: string | null
          gc_code: string | null
          gc_code_missing: boolean | null
          id: string
          is_stock_production: boolean
          is_test: boolean
          laminate_code: string | null
          line_kind: string
          measure: string | null
          model_id: string | null
          notes: string | null
          observation: string | null
          order_number: string
          priority: number
          product_description: string
          ref_tec: string | null
          reserved_cover_id: string | null
          reserved_cover_state: string | null
          reserved_shell_id: string | null
          reserved_shell_state: string | null
          service_type: string | null
          status: Database["public"]["Enums"]["order_status"]
          stock_item_id: string | null
          stock_item_type: string | null
          stock_quantity: number | null
          stock_stages: Database["public"]["Enums"]["production_stage"][] | null
          structure_type: string | null
        }
        ComputedFields: never
        Insert: {
          barcode?: string | null
          code_status?: string | null
          color?: string | null
          created_at?: string
          created_by?: string | null
          customer_order?: string | null
          customization?: string | null
          due_date?: string | null
          entry_date?: string | null
          fabric_ref?: string | null
          fabric_ref_tec?: string | null
          fabric_type?: string | null
          finishing?: string | null
          gc_code?: string | null
          gc_code_missing?: never
          id?: string
          is_stock_production?: boolean
          is_test?: boolean
          laminate_code?: string | null
          line_kind?: string
          measure?: string | null
          model_id?: string | null
          notes?: string | null
          observation?: string | null
          order_number: string
          priority?: number
          product_description: string
          ref_tec?: string | null
          reserved_cover_id?: string | null
          reserved_cover_state?: string | null
          reserved_shell_id?: string | null
          reserved_shell_state?: string | null
          service_type?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          stock_item_id?: string | null
          stock_item_type?: string | null
          stock_quantity?: number | null
          stock_stages?:
            | Database["public"]["Enums"]["production_stage"][]
            | null
          structure_type?: string | null
        }
        Update: {
          barcode?: string | null
          code_status?: string | null
          color?: string | null
          created_at?: string
          created_by?: string | null
          customer_order?: string | null
          customization?: string | null
          due_date?: string | null
          entry_date?: string | null
          fabric_ref?: string | null
          fabric_ref_tec?: string | null
          fabric_type?: string | null
          finishing?: string | null
          gc_code?: string | null
          gc_code_missing?: never
          id?: string
          is_stock_production?: boolean
          is_test?: boolean
          laminate_code?: string | null
          line_kind?: string
          measure?: string | null
          model_id?: string | null
          notes?: string | null
          observation?: string | null
          order_number?: string
          priority?: number
          product_description?: string
          ref_tec?: string | null
          reserved_cover_id?: string | null
          reserved_cover_state?: string | null
          reserved_shell_id?: string | null
          reserved_shell_state?: string | null
          service_type?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          stock_item_id?: string | null
          stock_item_type?: string | null
          stock_quantity?: number | null
          stock_stages?:
            | Database["public"]["Enums"]["production_stage"][]
            | null
          structure_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_orders_fabric_ref_tec_fkey"
            columns: ["fabric_ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_availability"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "production_orders_fabric_ref_tec_fkey"
            columns: ["fabric_ref_tec"]
            isOneToOne: false
            referencedRelation: "fabric_catalog"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "production_orders_laminate_code_fkey"
            columns: ["laminate_code"]
            isOneToOne: false
            referencedRelation: "ref_laminates"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "production_orders_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_orders_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "v_stage_time_summary"
            referencedColumns: ["model_id"]
          },
          {
            foreignKeyName: "production_orders_ref_tec_fkey"
            columns: ["ref_tec"]
            isOneToOne: false
            referencedRelation: "fabrics"
            referencedColumns: ["ref_tec"]
          },
          {
            foreignKeyName: "production_orders_reserved_cover_id_fkey"
            columns: ["reserved_cover_id"]
            isOneToOne: false
            referencedRelation: "covers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_orders_reserved_shell_id_fkey"
            columns: ["reserved_shell_id"]
            isOneToOne: false
            referencedRelation: "shells"
            referencedColumns: ["id"]
          },
        ]
      }
      quality_check_items: {
        Row: {
          check_id: string
          created_at: string
          id: string
          label: string
          photo_url: string | null
          status: string
          template_item_id: string | null
        }
        ComputedFields: never
        Insert: {
          check_id: string
          created_at?: string
          id?: string
          label: string
          photo_url?: string | null
          status: string
          template_item_id?: string | null
        }
        Update: {
          check_id?: string
          created_at?: string
          id?: string
          label?: string
          photo_url?: string | null
          status?: string
          template_item_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quality_check_items_check_id_fkey"
            columns: ["check_id"]
            isOneToOne: false
            referencedRelation: "quality_checks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quality_check_items_template_item_id_fkey"
            columns: ["template_item_id"]
            isOneToOne: false
            referencedRelation: "quality_template_items"
            referencedColumns: ["id"]
          },
        ]
      }
      quality_checks: {
        Row: {
          created_at: string
          family_code: string | null
          has_nok: boolean
          id: string
          intent_id: string | null
          notes: string | null
          operator_id: string | null
          order_id: string
          result: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          family_code?: string | null
          has_nok?: boolean
          id?: string
          intent_id?: string | null
          notes?: string | null
          operator_id?: string | null
          order_id: string
          result: string
          template_id?: string | null
        }
        Update: {
          created_at?: string
          family_code?: string | null
          has_nok?: boolean
          id?: string
          intent_id?: string | null
          notes?: string | null
          operator_id?: string | null
          order_id?: string
          result?: string
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quality_checks_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quality_checks_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quality_checks_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "quality_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      quality_template_items: {
        Row: {
          created_at: string
          id: string
          label: string
          sort_order: number
          template_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          sort_order?: number
          template_id: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          sort_order?: number
          template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quality_template_items_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "quality_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      quality_templates: {
        Row: {
          active: boolean
          category_code: string
          created_at: string
          id: string
          is_default: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category_code: string
          created_at?: string
          id?: string
          is_default?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          category_code?: string
          created_at?: string
          id?: string
          is_default?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ref_categories: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ref_colors: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ref_fabric_refs: {
        Row: {
          active: boolean
          code: string
          created_at: string
          fabric_type_code: string | null
          fabric_type_id: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          fabric_type_code?: string | null
          fabric_type_id?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          fabric_type_code?: string | null
          fabric_type_id?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ref_fabric_refs_fabric_type_code_fkey"
            columns: ["fabric_type_code"]
            isOneToOne: false
            referencedRelation: "ref_fabric_types"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "ref_fabric_refs_fabric_type_id_fkey"
            columns: ["fabric_type_id"]
            isOneToOne: false
            referencedRelation: "ref_fabric_types"
            referencedColumns: ["id"]
          },
        ]
      }
      ref_fabric_types: {
        Row: {
          active: boolean
          code: string
          created_at: string
          directional: boolean
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          directional?: boolean
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          directional?: boolean
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ref_laminates: {
        Row: {
          active: boolean
          code: string
          created_at: string
          label: string
          name: string
          synonyms: string[]
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          label: string
          name: string
          synonyms?: string[]
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          label?: string
          name?: string
          synonyms?: string[]
        }
        Relationships: []
      }
      ref_measures: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ref_sofa_families: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ref_structures: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      rework_events: {
        Row: {
          created_at: string
          detected_at_stage: Database["public"]["Enums"]["production_stage"]
          id: string
          operator_id: string | null
          order_id: string | null
          reason_id: string | null
          reason_notes: string | null
          resolved_at: string | null
          sent_to_stage: Database["public"]["Enums"]["production_stage"]
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_at_stage: Database["public"]["Enums"]["production_stage"]
          id?: string
          operator_id?: string | null
          order_id?: string | null
          reason_id?: string | null
          reason_notes?: string | null
          resolved_at?: string | null
          sent_to_stage: Database["public"]["Enums"]["production_stage"]
          status?: string
        }
        Update: {
          created_at?: string
          detected_at_stage?: Database["public"]["Enums"]["production_stage"]
          id?: string
          operator_id?: string | null
          order_id?: string | null
          reason_id?: string | null
          reason_notes?: string | null
          resolved_at?: string | null
          sent_to_stage?: Database["public"]["Enums"]["production_stage"]
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "rework_events_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rework_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rework_events_reason_id_fkey"
            columns: ["reason_id"]
            isOneToOne: false
            referencedRelation: "rework_reasons"
            referencedColumns: ["id"]
          },
        ]
      }
      rework_reasons: {
        Row: {
          active: boolean
          created_at: string
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          label: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          label?: string
        }
        Relationships: []
      }
      semi_finished_stock: {
        Row: {
          description: string | null
          id: string
          location: string | null
          min_quantity: number
          model_id: string | null
          quantity: number
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          location?: string | null
          min_quantity?: number
          model_id?: string | null
          quantity?: number
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Update: {
          description?: string | null
          id?: string
          location?: string | null
          min_quantity?: number
          model_id?: string | null
          quantity?: number
          stage?: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "semi_finished_stock_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "semi_finished_stock_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "v_stage_time_summary"
            referencedColumns: ["model_id"]
          },
        ]
      }
      shell_batch_logs: {
        Row: {
          batch_id: string
          event: string
          event_at: string
          id: string
          operator_id: string | null
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          event: string
          event_at?: string
          id?: string
          operator_id?: string | null
        }
        Update: {
          batch_id?: string
          event?: string
          event_at?: string
          id?: string
          operator_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shell_batch_logs_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "shell_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shell_batch_logs_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
        ]
      }
      shell_batches: {
        Row: {
          added_to_stock: number
          assigned_to_orders: number
          created_at: string
          finished_at: string | null
          id: string
          is_paused: boolean
          operator_id: string | null
          paused_seconds: number
          productive_seconds: number
          quantity: number
          seconds_per_unit: number | null
          shell_id: string | null
          started_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          added_to_stock?: number
          assigned_to_orders?: number
          created_at?: string
          finished_at?: string | null
          id?: string
          is_paused?: boolean
          operator_id?: string | null
          paused_seconds?: number
          productive_seconds?: number
          quantity: number
          seconds_per_unit?: number | null
          shell_id?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          added_to_stock?: number
          assigned_to_orders?: number
          created_at?: string
          finished_at?: string | null
          id?: string
          is_paused?: boolean
          operator_id?: string | null
          paused_seconds?: number
          productive_seconds?: number
          quantity?: number
          seconds_per_unit?: number | null
          shell_id?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shell_batches_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shell_batches_shell_id_fkey"
            columns: ["shell_id"]
            isOneToOne: false
            referencedRelation: "shells"
            referencedColumns: ["id"]
          },
        ]
      }
      shells: {
        Row: {
          active: boolean
          category_code: string | null
          code: string
          created_at: string
          id: string
          location: string | null
          min_quantity: number
          name: string
          quantity: number
          reserved: number
          state: string
          structure_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category_code?: string | null
          code: string
          created_at?: string
          id?: string
          location?: string | null
          min_quantity?: number
          name: string
          quantity?: number
          reserved?: number
          state?: string
          structure_code?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          category_code?: string | null
          code?: string
          created_at?: string
          id?: string
          location?: string | null
          min_quantity?: number
          name?: string
          quantity?: number
          reserved?: number
          state?: string
          structure_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      sla_breaches: {
        Row: {
          actual_productive_minutes: number
          created_at: string
          expected_minutes: number
          id: string
          operator_id: string | null
          order_id: string | null
          over_minutes: number
          stage: Database["public"]["Enums"]["production_stage"]
        }
        ComputedFields: never
        Insert: {
          actual_productive_minutes: number
          created_at?: string
          expected_minutes: number
          id?: string
          operator_id?: string | null
          order_id?: string | null
          over_minutes: number
          stage: Database["public"]["Enums"]["production_stage"]
        }
        Update: {
          actual_productive_minutes?: number
          created_at?: string
          expected_minutes?: number
          id?: string
          operator_id?: string | null
          order_id?: string | null
          over_minutes?: number
          stage?: Database["public"]["Enums"]["production_stage"]
        }
        Relationships: [
          {
            foreignKeyName: "sla_breaches_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sla_breaches_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "production_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      stage_day_assignment: {
        Row: {
          operator_id: string
          present: boolean
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          operator_id: string
          present?: boolean
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
          work_date: string
        }
        Update: {
          operator_id?: string
          present?: boolean
          stage?: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "stage_day_assignment_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
        ]
      }
      stage_lead_offsets: {
        Row: {
          days_before_estofo: number
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          days_before_estofo?: number
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Update: {
          days_before_estofo?: number
          stage?: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Relationships: []
      }
      stage_pauses: {
        Row: {
          created_at: string
          ended_at: string | null
          id: string
          notes: string | null
          operator_id: string | null
          order_coli_stage_id: string | null
          order_id: string | null
          order_stage_id: string | null
          reason_id: string | null
          stage: Database["public"]["Enums"]["production_stage"] | null
          started_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          id?: string
          notes?: string | null
          operator_id?: string | null
          order_coli_stage_id?: string | null
          order_id?: string | null
          order_stage_id?: string | null
          reason_id?: string | null
          stage?: Database["public"]["Enums"]["production_stage"] | null
          started_at?: string
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          id?: string
          notes?: string | null
          operator_id?: string | null
          order_coli_stage_id?: string | null
          order_id?: string | null
          order_stage_id?: string | null
          reason_id?: string | null
          stage?: Database["public"]["Enums"]["production_stage"] | null
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stage_pauses_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_pauses_order_coli_stage_id_fkey"
            columns: ["order_coli_stage_id"]
            isOneToOne: false
            referencedRelation: "order_coli_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_pauses_order_stage_id_fkey"
            columns: ["order_stage_id"]
            isOneToOne: false
            referencedRelation: "order_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_pauses_reason_id_fkey"
            columns: ["reason_id"]
            isOneToOne: false
            referencedRelation: "pause_reasons"
            referencedColumns: ["id"]
          },
        ]
      }
      stage_sla_category: {
        Row: {
          category_code: string
          created_at: string
          expected_minutes: number
          id: string
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_code: string
          created_at?: string
          expected_minutes: number
          id?: string
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Update: {
          category_code?: string
          created_at?: string
          expected_minutes?: number
          id?: string
          stage?: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Relationships: []
      }
      stage_sla_model: {
        Row: {
          category_code: string
          created_at: string
          expected_minutes: number
          id: string
          model_code: string
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_code: string
          created_at?: string
          expected_minutes: number
          id?: string
          model_code: string
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Update: {
          category_code?: string
          created_at?: string
          expected_minutes?: number
          id?: string
          model_code?: string
          stage?: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Relationships: []
      }
      stage_sla_product: {
        Row: {
          category_code: string
          created_at: string
          expected_minutes: number
          id: string
          measure_code: string
          model_code: string
          stage: Database["public"]["Enums"]["production_stage"]
          structure_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_code: string
          created_at?: string
          expected_minutes: number
          id?: string
          measure_code: string
          model_code: string
          stage: Database["public"]["Enums"]["production_stage"]
          structure_code: string
          updated_at?: string
        }
        Update: {
          category_code?: string
          created_at?: string
          expected_minutes?: number
          id?: string
          measure_code?: string
          model_code?: string
          stage?: Database["public"]["Enums"]["production_stage"]
          structure_code?: string
          updated_at?: string
        }
        Relationships: []
      }
      stage_time_campaign: {
        Row: {
          category_code: string
          created_at: string
          id: string
          open: boolean
          stage: Database["public"]["Enums"]["production_stage"]
        }
        ComputedFields: never
        Insert: {
          category_code: string
          created_at?: string
          id?: string
          open?: boolean
          stage: Database["public"]["Enums"]["production_stage"]
        }
        Update: {
          category_code?: string
          created_at?: string
          id?: string
          open?: boolean
          stage?: Database["public"]["Enums"]["production_stage"]
        }
        Relationships: []
      }
      stage_time_declarations: {
        Row: {
          created_at: string
          id: string
          minutes: number
          model_id: string
          note: string | null
          operator_id: string
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          minutes: number
          model_id: string
          note?: string | null
          operator_id: string
          stage: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          minutes?: number
          model_id?: string
          note?: string | null
          operator_id?: string
          stage?: Database["public"]["Enums"]["production_stage"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stage_time_declarations_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_time_declarations_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "v_stage_time_summary"
            referencedColumns: ["model_id"]
          },
          {
            foreignKeyName: "stage_time_declarations_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
        ]
      }
      stage_time_logs: {
        Row: {
          created_at: string
          event: string
          event_at: string
          id: string
          operator_id: string | null
          order_stage_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event: string
          event_at?: string
          id?: string
          operator_id?: string | null
          order_stage_id: string
        }
        Update: {
          created_at?: string
          event?: string
          event_at?: string
          id?: string
          operator_id?: string | null
          order_stage_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stage_time_logs_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_time_logs_order_stage_id_fkey"
            columns: ["order_stage_id"]
            isOneToOne: false
            referencedRelation: "order_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      stage_work_intervals: {
        Row: {
          created_at: string
          ended_at: string
          id: string
          operator_id: string | null
          order_id: string | null
          order_stage_id: string
          seconds: number
          stage: Database["public"]["Enums"]["production_stage"] | null
          started_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at: string
          id?: string
          operator_id?: string | null
          order_id?: string | null
          order_stage_id: string
          seconds?: number
          stage?: Database["public"]["Enums"]["production_stage"] | null
          started_at: string
        }
        Update: {
          created_at?: string
          ended_at?: string
          id?: string
          operator_id?: string | null
          order_id?: string | null
          order_stage_id?: string
          seconds?: number
          stage?: Database["public"]["Enums"]["production_stage"] | null
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stage_work_intervals_operator_id_fkey"
            columns: ["operator_id"]
            isOneToOne: false
            referencedRelation: "operators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stage_work_intervals_order_stage_id_fkey"
            columns: ["order_stage_id"]
            isOneToOne: false
            referencedRelation: "order_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_movements: {
        Row: {
          created_at: string
          delta: number
          id: string
          item_id: string
          item_type: string
          reason: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delta: number
          id?: string
          item_id: string
          item_type: string
          reason?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          delta?: number
          id?: string
          item_id?: string
          item_type?: string
          reason?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      structure_coli_routes: {
        Row: {
          category_code: string
          coli_name: string
          coli_number: number
          created_at: string
          id: string
          structure_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_code: string
          coli_name: string
          coli_number: number
          created_at?: string
          id?: string
          structure_code: string
          updated_at?: string
        }
        Update: {
          category_code?: string
          coli_name?: string
          coli_number?: number
          created_at?: string
          id?: string
          structure_code?: string
          updated_at?: string
        }
        Relationships: []
      }
      structure_coli_stages: {
        Row: {
          id: string
          included: boolean
          route_id: string
          sort_order: number
          stage: Database["public"]["Enums"]["production_stage"]
        }
        ComputedFields: never
        Insert: {
          id?: string
          included?: boolean
          route_id: string
          sort_order?: number
          stage: Database["public"]["Enums"]["production_stage"]
        }
        Update: {
          id?: string
          included?: boolean
          route_id?: string
          sort_order?: number
          stage?: Database["public"]["Enums"]["production_stage"]
        }
        Relationships: [
          {
            foreignKeyName: "structure_coli_stages_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "structure_coli_routes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      fabric_availability: {
        Row: {
          collection: string | null
          color: string | null
          color_code: string | null
          fabric_code6: string | null
          fabric_type: string | null
          location: string | null
          meters: number | null
          min_meters: number | null
          name: string | null
          needs_review: string | null
          price_class: string | null
          ref_tec: string | null
          status: string | null
          supplier_number: string | null
          supplier_ref: string | null
        }
        ComputedFields: never
        Insert: {
          collection?: string | null
          color?: string | null
          color_code?: string | null
          fabric_code6?: string | null
          fabric_type?: string | null
          location?: string | null
          meters?: number | null
          min_meters?: number | null
          name?: string | null
          needs_review?: string | null
          price_class?: string | null
          ref_tec?: string | null
          status?: never
          supplier_number?: string | null
          supplier_ref?: string | null
        }
        Update: {
          collection?: string | null
          color?: string | null
          color_code?: string | null
          fabric_code6?: string | null
          fabric_type?: string | null
          location?: string | null
          meters?: number | null
          min_meters?: number | null
          name?: string | null
          needs_review?: string | null
          price_class?: string | null
          ref_tec?: string | null
          status?: never
          supplier_number?: string | null
          supplier_ref?: string | null
        }
        Relationships: []
      }
      v_stage_time_summary: {
        Row: {
          category_code: string | null
          divergencia_pct: number | null
          maximo: number | null
          media: number | null
          mediana: number | null
          minimo: number | null
          model_code: string | null
          model_id: string | null
          model_name: string | null
          n_declaracoes: number | null
          sla_atual: number | null
          stage: Database["public"]["Enums"]["production_stage"] | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      activate_orders: { Args: { _order_ids: string[] }; Returns: Json }
      add_business_days: { Args: { _d: string; _n: number }; Returns: string }
      adjust_stock_atomic: {
        Args: {
          _delta: number
          _item_id: string
          _item_type: string
          _reason?: string
        }
        Returns: Json
      }
      admin_pause_forgotten_stage: {
        Args: { _order_coli_stage_id: string; _reason?: string }
        Returns: Json
      }
      assert_coli_previous_stages_done: {
        Args: {
          _order_coli_id: string
          _stage: Database["public"]["Enums"]["production_stage"]
        }
        Returns: undefined
      }
      assert_fabric_consumed: {
        Args: { _order_id: string }
        Returns: undefined
      }
      assert_office_or_admin: { Args: { _action: string }; Returns: undefined }
      assert_operator_is_session: {
        Args: {
          _op: Omit<
            Database["public"]["Tables"]["operators"]["Row"],
            Database["public"]["Tables"]["operators"]["ComputedFields"]
          >
        }
        Returns: undefined
      }
      assert_order_previous_stages_done_any: {
        Args: {
          _order_id: string
          _stage: Database["public"]["Enums"]["production_stage"]
        }
        Returns: undefined
      }
      assert_picking_actor: {
        Args: {
          _op: Omit<
            Database["public"]["Tables"]["operators"]["Row"],
            Database["public"]["Tables"]["operators"]["ComputedFields"]
          >
        }
        Returns: undefined
      }
      assert_previous_stages_done: {
        Args: {
          _order_id: string
          _stage: Database["public"]["Enums"]["production_stage"]
        }
        Returns: undefined
      }
      assert_shell_batch_actor: {
        Args: {
          _batch: Omit<
            Database["public"]["Tables"]["shell_batches"]["Row"],
            Database["public"]["Tables"]["shell_batches"]["ComputedFields"]
          >
          _op: Omit<
            Database["public"]["Tables"]["operators"]["Row"],
            Database["public"]["Tables"]["operators"]["ComputedFields"]
          >
        }
        Returns: undefined
      }
      begin_picking_dispatch: {
        Args: { _operator_code: string; _order_ids: string[] }
        Returns: Json
      }
      cancel_coli_stage_start: {
        Args: { _operator_code: string; _order_coli_stage_id: string }
        Returns: Json
      }
      cancel_order_stage_start: {
        Args: { _operator_code: string; _order_stage_id: string }
        Returns: Json
      }
      cancel_order_with_recovery: { Args: { _order_id: string }; Returns: Json }
      cancel_order_with_recovery_impl: {
        Args: { _order_id: string }
        Returns: Json
      }
      complete_stock_production: { Args: { _order_id: string }; Returns: Json }
      complete_stock_production_internal: {
        Args: { _order_id: string }
        Returns: Json
      }
      consume_fabric: {
        Args: {
          p_meters: number
          p_operator?: string
          p_order_id: string
          p_ref_tec: string
        }
        Returns: number
      }
      consume_fabric_for_order: {
        Args: {
          _meters: number
          _operator_code?: string
          _order_id: string
          _roll_id: string
        }
        Returns: Json
      }
      count_backlog_batches: { Args: Record<PropertyKey, never>; Returns: Json }
      create_floor_call: {
        Args: {
          _kind: string
          _message: string
          _reason: string
          _stage: string
          _to: string[]
        }
        Returns: number
      }
      create_order_colis: { Args: { _order_id: string }; Returns: Json }
      erp_ingest_order: { Args: { _hash: string; _p: Json }; Returns: Json }
      erp_outbox_claim: {
        Args: { _lease_seconds: number; _limit: number; _owner: string }
        Returns: {
          acked_at: string | null
          attempts: number
          created_at: string
          event_id: string
          event_status: string
          last_attempt_at: string | null
          last_error: string | null
          last_response_code: number | null
          lease_expires_at: string | null
          lease_owner: string | null
          link_id: string
          next_attempt_at: string
          occurred_at: string
          order_id: string
          payload: NonNullable<Json>
          state: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "erp_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      erp_outbox_complete: {
        Args: {
          _code: number
          _error: string
          _event_id: string
          _owner: string
          _state: string
        }
        Returns: boolean
      }
      erp_outbox_enqueue: {
        Args: {
          at: string
          k: string
          l: Omit<
            Database["public"]["Tables"]["erp_order_links"]["Row"],
            Database["public"]["Tables"]["erp_order_links"]["ComputedFields"]
          >
        }
        Returns: undefined
      }
      erp_outbox_retry_now: { Args: { _event_id: string }; Returns: boolean }
      erp_record_run: { Args: { _summary: string }; Returns: undefined }
      erp_set_worker_enabled: { Args: { _enabled: boolean }; Returns: Json }
      erp_validate_mapping: {
        Args: {
          _fabric_ref_tec: string
          _measure: string
          _model_id: string
          _notes: string
          _product_id: string
          _structure_type: string
        }
        Returns: Json
      }
      finalize_shell_batch: {
        Args: { _batch_id: string; _operator_code: string }
        Returns: Json
      }
      finalize_shell_batch_impl: {
        Args: { _batch_id: string; _operator_code: string }
        Returns: Json
      }
      finalize_stage_group: {
        Args: { _operator_code: string; _order_stage_ids: string[] }
        Returns: Json
      }
      find_matching_cover: {
        Args: { _order_id: string }
        Returns: {
          active: boolean
          code: string
          color_code: string | null
          created_at: string
          fabric_ref_code: string | null
          fabric_type_code: string | null
          id: string
          location: string | null
          measure_code: string | null
          min_quantity: number
          model_code: string | null
          name: string
          quantity: number
          reserved: number
          state: string
          structure_code: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "covers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      find_matching_cover_state: {
        Args: { _order_id: string; _state: string }
        Returns: {
          active: boolean
          code: string
          color_code: string | null
          created_at: string
          fabric_ref_code: string | null
          fabric_type_code: string | null
          id: string
          location: string | null
          measure_code: string | null
          min_quantity: number
          model_code: string | null
          name: string
          quantity: number
          reserved: number
          state: string
          structure_code: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "covers"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_activation_suggestions: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_backlog: { Args: Record<PropertyKey, never>; Returns: Json }
      get_day_stage_orders: {
        Args: {
          _date: string
          _stage: Database["public"]["Enums"]["production_stage"]
        }
        Returns: Json
      }
      get_expected_minutes: {
        Args: {
          _order_id: string
          _stage: Database["public"]["Enums"]["production_stage"]
        }
        Returns: number
      }
      get_global_capacity_load: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      get_idle_report: { Args: { _from: string; _to: string }; Returns: Json }
      get_order_progress: { Args: { _query: string }; Returns: Json }
      get_order_route_keys: {
        Args: { _order_id: string }
        Returns: {
          category_code: string
          structure_code: string
        }[]
      }
      get_public_factory_panel: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_stage_capacity_load: {
        Args: {
          _from: string
          _stage: Database["public"]["Enums"]["production_stage"]
          _to: string
        }
        Returns: Json
      }
      get_stage_groups: {
        Args: { _stage: Database["public"]["Enums"]["production_stage"] }
        Returns: Json
      }
      get_stage_queue: {
        Args: { _stage: Database["public"]["Enums"]["production_stage"] }
        Returns: Json
      }
      get_stage_target_dates: {
        Args: { _order_id: string }
        Returns: {
          stage: Database["public"]["Enums"]["production_stage"]
          status: string
          target_date: string
        }[]
      }
      get_week_capacity_plan: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      has_any_app_role: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      i_am_leader: { Args: Record<PropertyKey, never>; Returns: boolean }
      idle_report_impl: { Args: { _from: string; _to: string }; Returns: Json }
      is_operator_only: { Args: { _user_id: string }; Returns: boolean }
      is_picker_only: { Args: { _user_id: string }; Returns: boolean }
      labor_by_person: {
        Args: { _from: string; _to: string }
        Returns: {
          day: string
          operator_code: string
          operator_id: string
          operator_name: string
          seconds: number
          stages: number
        }[]
      }
      list_forgotten_stages: {
        Args: { _min_hours?: number }
        Returns: {
          coli_number: number
          hours_running: number
          is_test: boolean
          operator_code: string
          operator_id: string
          operator_name: string
          order_coli_stage_id: string
          order_id: string
          order_number: string
          stage: Database["public"]["Enums"]["production_stage"]
          started_at: string
          total_colis: number
        }[]
      }
      list_my_picked_orders: {
        Args: { _limit?: number }
        Returns: {
          coli_count: number
          color: string
          finished_at: string
          measure: string
          operator_code: string
          operator_name: string
          order_id: string
          order_number: string
          product_description: string
          structure_type: string
        }[]
      }
      my_operator_id: { Args: Record<PropertyKey, never>; Returns: string }
      prev_business_day: { Args: { _d: string }; Returns: string }
      preview_cancel_order: { Args: { _order_id: string }; Returns: Json }
      promote_stage_times: {
        Args: {
          p_category?: string
          p_model_id?: string
          p_stage?: Database["public"]["Enums"]["production_stage"]
        }
        Returns: number
      }
      receive_fabric: {
        Args: {
          p_meters: number
          p_reason?: string
          p_ref_tec: string
          p_user?: string
        }
        Returns: number
      }
      record_coli_stage_event: {
        Args: {
          _event: string
          _operator_code: string
          _order_coli_stage_id: string
        }
        Returns: Json
      }
      record_picking_dispatch: {
        Args: {
          _batch_id: string
          _operator_code: string
          _order_ids: string[]
          _response_body: string
          _response_code: number
          _status: string
        }
        Returns: Json
      }
      record_shell_batch_event: {
        Args: { _batch_id: string; _event: string; _operator_code: string }
        Returns: Json
      }
      record_stage_event: {
        Args: {
          _event: string
          _operator_code: string
          _order_stage_id: string
        }
        Returns: Json
      }
      refresh_order_coli_barcodes: {
        Args: { _order_id: string }
        Returns: undefined
      }
      repair_missing_coli_stages: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      resolve_order_recipe: {
        Args: { _order_id: string }
        Returns: {
          category_code: string
          cover_required: boolean
          created_at: string
          foam_description: string | null
          id: string
          measure_code: string
          meters_per_unit: number | null
          model_code: string
          notes: string | null
          shell_id: string | null
          structure_code: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "product_recipe"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      scan_picking_coli: {
        Args: {
          _operator_code: string
          _order_id: string
          _scanned_code: string
        }
        Returns: Json
      }
      send_to_rework: {
        Args: {
          _detected_stage: Database["public"]["Enums"]["production_stage"]
          _operator_code: string
          _order_coli_id?: string
          _order_id: string
          _reason_id: string
          _reason_notes: string
          _target_stage: Database["public"]["Enums"]["production_stage"]
        }
        Returns: Json
      }
      set_open_pause_reason: {
        Args: { _notes: string; _operator_code: string; _reason_id: string }
        Returns: number
      }
      set_operator_leader: {
        Args: { _operator_id: string; _value: boolean }
        Returns: undefined
      }
      set_orders_test_flag: {
        Args: { _is_test: boolean; _order_ids: string[] }
        Returns: number
      }
      shell_needs_grouped: {
        Args: Record<PropertyKey, never>
        Returns: {
          available: number
          gross_need: number
          net_need: number
          quantity: number
          reserved: number
          shell_code: string
          shell_id: string
          shell_name: string
          waiting_orders: Json
        }[]
      }
      stage_order_index: {
        Args: { _s: Database["public"]["Enums"]["production_stage"] }
        Returns: number
      }
      stage_prerequisites: {
        Args: { _stage: Database["public"]["Enums"]["production_stage"] }
        Returns: Database["public"]["Enums"]["production_stage"][]
      }
      start_shell_batch: {
        Args: { _operator_code: string; _quantity: number; _shell_id: string }
        Returns: string
      }
      sync_order_stage_from_colis: {
        Args: {
          _order_id: string
          _stage: Database["public"]["Enums"]["production_stage"]
        }
        Returns: undefined
      }
      try_reserve_for_order: { Args: { _order_id: string }; Returns: Json }
      undo_fabric_consumption: { Args: { _order_id: string }; Returns: Json }
      update_floor_call_status: {
        Args: { _id: string; _status: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "operador" | "escritorio" | "picador"
      order_status:
        | "pendente"
        | "em_producao"
        | "concluida"
        | "cancelada"
        | "em_armazem"
      production_stage:
        | "estrutura"
        | "corte"
        | "costura"
        | "branco"
        | "estofagem"
        | "qualidade"
        | "embalagem"
        | "picagem"
      stage_status: "pendente" | "em_curso" | "concluida" | "bloqueada"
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
    Enums: {
      app_role: ["admin", "operador", "escritorio", "picador"],
      order_status: [
        "pendente",
        "em_producao",
        "concluida",
        "cancelada",
        "em_armazem",
      ],
      production_stage: [
        "estrutura",
        "corte",
        "costura",
        "branco",
        "estofagem",
        "qualidade",
        "embalagem",
        "picagem",
      ],
      stage_status: ["pendente", "em_curso", "concluida", "bloqueada"],
    },
  },
} as const
