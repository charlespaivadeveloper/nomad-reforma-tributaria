import { boot } from '#q-app/wrappers'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Supabase é opcional no MVP — simulador funciona sem ele
export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

export default boot(({ app }) => {
  app.config.globalProperties.$supabase = supabase
})
