require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());
// Home route – shows a message when you visit http://localhost:5000
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to TS Academy LMS API!',
    status: 'Server is running perfectly',
    docs: 'Visit /api-docs for full API documentation'
  });
});

// Supabase client (magic backpack)
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
// Test query to check if tables are accessible
//supabase
  //.from('profiles')
 // .select('count(*)', { count: 'exact', head: true })
  //.then(({ count, error }) => {
   // if (error) {
    //  console.log('Test query failed:', error.message);
   // } else {
   //   console.log('Test query success! Profiles table exists. Count:', count);
   // }
  //});
// Routes (like doors to rooms)
app.use('/api/users', require('./routes/users'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/grades', require('./routes/grades'));
app.use('/api/discussions', require('./routes/discussions'));

// Swagger for instructions book
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'LMS API',
    version: '1.0.0'
  }
};
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));