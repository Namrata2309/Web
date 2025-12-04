<?php
// Serve static files (JS, CSS, images, etc.)
$request = $_SERVER['REQUEST_URI'];
$file = __DIR__ . $request;

if ($request !== '/' && file_exists($file) && !is_dir($file)) {
    return false; // Let Apache or PHP's built-in server serve the file
}

// Fallback to index.html for React Router
readfile(__DIR__ . '/index.html');
