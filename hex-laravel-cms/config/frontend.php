<?php

return [
    'url' => rtrim((string) env('FRONTEND_URL', 'https://hexa-fawn.vercel.app'), '/'),
    'revalidate_secret' => (string) env('FRONTEND_REVALIDATE_SECRET', ''),
    'timeout' => (float) env('FRONTEND_REVALIDATE_TIMEOUT', 2.0),
];
