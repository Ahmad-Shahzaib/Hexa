<?php

return [
    'url' => rtrim((string) env('FRONTEND_URL', 'http://localhost:3000'), '/'),
    'revalidate_secret' => (string) env('FRONTEND_REVALIDATE_SECRET', ''),
    'timeout' => (float) env('FRONTEND_REVALIDATE_TIMEOUT', 2.0),
];
