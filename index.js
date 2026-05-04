import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://tctwofuopgntvhzpcawq.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjdHdvZnVvcGdudHZoenBjYXdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NTE3MDYsImV4cCI6MjA5MzQyNzcwNn0.6RFz-ZeOR_c4CYHTqEwiTzx5qzbnaCObzY7j7fWx3ng'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerEstudiantes() {
 const { data, error } = await supabase
 .from('Estudiantes')
 .select('*')
 if (error) {
 console.log('Error:', error)
 } else {
 console.log('Datos:', data)
 }
}
obtenerEstudiantes()