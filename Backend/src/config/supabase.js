// 'use strict';

// const { createClient } = require('@supabase/supabase-js');
// const env = require('./env');

// const supabaseAnon = createClient(
//   env.SUPABASE_URL,
//   env.SUPABASE_ANON_KEY
// );

// const supabaseAdmin = createClient(
//   env.SUPABASE_URL,
//   env.SUPABASE_SERVICE_KEY,
//   {
//     auth: {
//       autoRefreshToken: false,
//       persistSession: false,
//     },
//   }
// );

// module.exports = { supabaseAnon, supabaseAdmin };

'use strict';

const { createClient } = require('@supabase/supabase-js');
const env = require('./env');

const supabaseAnon = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_ANON_KEY
);

const supabaseAdmin = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_SERVICE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

module.exports = { supabaseAnon, supabaseAdmin };