import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://ndgtynlsgwjqgnsjhsib.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjA1MmM0OTI0LTY2M2UtNDQ0Yy04MGRhLWVkNTYyNjYzNWY5NiJ9.eyJwcm9qZWN0SWQiOiJuZGd0eW5sc2d3anFnbnNqaHNpYiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY1MjcyMTIwLCJleHAiOjIwODA2MzIxMjAsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.kcyobFipiHrGcNeetmqLULC-vpAFq6bgmsCk7MC-R80';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };