import { useEffect, useState, useRef } from 'react'
import { supabase } from '../lib/supabase'

type RealtimeFilter = { column: string; value: string } | null

export function useRealtimeChannel<T extends { id: string }>(
  table: string,
  filter: RealtimeFilter,
  queryFn: () => Promise<T[]>,
) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true

    async function load() {
      try {
        const rows = await queryFn()
        if (mountedRef.current) {
          setData(rows)
          setLoading(false)
        }
      } catch (err) {
        if (mountedRef.current) {
          setError(err instanceof Error ? err : new Error(String(err)))
          setLoading(false)
        }
      }
    }

    load()

    const channelName = filter
      ? `${table}:${filter.column}=eq.${filter.value}`
      : `${table}:all`

    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table,
          ...(filter ? { filter: `${filter.column}=eq.${filter.value}` } : {}),
        },
        (payload) => {
          if (!mountedRef.current) return
          if (payload.eventType === 'INSERT') {
            setData((prev) => [...prev, payload.new as T])
          } else if (payload.eventType === 'UPDATE') {
            setData((prev) =>
              prev.map((row) => (row.id === (payload.new as T).id ? (payload.new as T) : row)),
            )
          } else if (payload.eventType === 'DELETE') {
            setData((prev) => prev.filter((row) => row.id !== (payload.old as T).id))
          }
        },
      )
      .subscribe()

    return () => {
      mountedRef.current = false
      supabase.removeChannel(channel)
    }
  }, [table, filter?.column, filter?.value])

  return { data, loading, error }
}
