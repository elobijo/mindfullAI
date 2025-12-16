import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://kyrgyktpxkyqzcbcurcx.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImY0YjliZTMwLTIzYjItNGJkMy04ZmNmLTdlYzk1Y2ZlMWMwZCJ9.eyJwcm9qZWN0SWQiOiJreXJneWt0cHhreXF6Y2JjdXJjeCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY1OTA5MzI5LCJleHAiOjIwODEyNjkzMjksImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.5zRLwzS2ejuokHq_QSAdOaJRmkUV1IHbptnSRL3LWLA';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };