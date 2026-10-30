<?php

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Database\MySqlConnection;
use Illuminate\Database\Schema\Grammars\MySqlGrammar;

$pdo = new class extends PDO {
    public function __construct() {}
};

$conn = new MySqlConnection($pdo, 'hex_laravel_cms', '', ['charset' => 'utf8mb4', 'collation' => 'utf8mb4_unicode_ci']);
$conn->setSchemaGrammar(new MySqlGrammar());

$output = [];
$output[] = "-- ========================================================";
$output[] = "-- HEX Industrial KSA - Complete MySQL / MariaDB Database Dump";
$output[] = "-- Generated on: " . date('Y-m-d H:i:s T');
$output[] = "-- Compatible with: MySQL 5.7+, MySQL 8.0+, MariaDB 10.3+";
$output[] = "-- Target Database: hex_laravel_cms (or your cPanel/Hostinger DB)";
$output[] = "-- ========================================================\n";
$output[] = "SET NAMES utf8mb4;";
$output[] = "SET FOREIGN_KEY_CHECKS = 0;";
$output[] = "SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';";
$output[] = "SET time_zone = '+03:00';\n";

// 1. Create migrations table DDL
$output[] = "-- --------------------------------------------------------";
$output[] = "-- Table structure for table `migrations`";
$output[] = "-- --------------------------------------------------------";
$output[] = "DROP TABLE IF EXISTS `migrations`;";
$output[] = "CREATE TABLE `migrations` (";
$output[] = "  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,";
$output[] = "  `migration` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,";
$output[] = "  `batch` int(11) NOT NULL,";
$output[] = "  PRIMARY KEY (`id`)";
$output[] = ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;\n";

// 2. Compile all migration DDLs via MySqlGrammar
$files = glob(__DIR__ . '/database/migrations/*.php');
sort($files);

$ddlQueries = [];

foreach ($files as $file) {
    $migration = require $file;
    if (is_object($migration)) {
        $pretended = $conn->pretend(function() use ($migration, $conn) {
            $prev = \Illuminate\Support\Facades\Schema::getFacadeRoot();
            \Illuminate\Support\Facades\Schema::swap($conn->getSchemaBuilder());
            $migration->up();
            \Illuminate\Support\Facades\Schema::swap($prev);
        });
        foreach ($pretended as $q) {
            $ddlQueries[] = $q['query'];
        }
    }
}

// Write compiled DDLs
$output[] = "-- --------------------------------------------------------";
$output[] = "-- Database Schema (Tables & Constraints)";
$output[] = "-- --------------------------------------------------------\n";

foreach ($ddlQueries as $query) {
    // Add DROP TABLE IF EXISTS before CREATE TABLE
    if (preg_match('/^create table `([^`]+)`/i', $query, $matches)) {
        $tableName = $matches[1];
        $output[] = "DROP TABLE IF EXISTS `{$tableName}`;";
    }
    $output[] = $query . ";\n";
}

// 3. Export data from SQLite
$sqlitePdo = DB::connection('sqlite')->getPdo();

$tablesToExport = [
    'migrations',
    'users',
    'categories',
    'products',
    'projects',
    'articles',
    'page_sections',
    'settings',
    'consultation_quotes',
    'dealer_applications',
    'media',
];

$output[] = "-- ========================================================";
$output[] = "-- Table Data Inserts";
$output[] = "-- ========================================================\n";

foreach ($tablesToExport as $table) {
    $rows = DB::table($table)->get()->map(fn ($r) => (array) $r)->toArray();
    $count = count($rows);

    $output[] = "-- --------------------------------------------------------";
    $output[] = "-- Dumping data for table `{$table}` ({$count} rows)";
    $output[] = "-- --------------------------------------------------------";

    if ($count === 0) {
        $output[] = "-- No data for table `{$table}`\n";
        continue;
    }

    $columns = array_keys($rows[0]);
    $columnList = implode(', ', array_map(fn ($c) => "`{$c}`", $columns));

    $output[] = "LOCK TABLES `{$table}` WRITE;";

    // Chunk inserts in batches of 25 rows
    $chunks = array_chunk($rows, 25);
    foreach ($chunks as $chunk) {
        $valuesStatements = [];
        foreach ($chunk as $row) {
            $vals = [];
            foreach ($columns as $col) {
                $val = $row[$col];
                if ($val === null) {
                    $vals[] = 'NULL';
                } elseif (is_numeric($val) && !is_string($val)) {
                    $vals[] = $val;
                } else {
                    // Escape for SQL
                    $escaped = addcslashes($val, "\x00\n\r\'\"\x1a\\");
                    $vals[] = "'{$escaped}'";
                }
            }
            $valuesStatements[] = '(' . implode(', ', $vals) . ')';
        }
        $output[] = "INSERT INTO `{$table}` ({$columnList}) VALUES\n  " . implode(",\n  ", $valuesStatements) . ";";
    }

    $output[] = "UNLOCK TABLES;\n";
}

$output[] = "SET FOREIGN_KEY_CHECKS = 1;\n";
$output[] = "-- Dump completed successfully.";

$sqlFile = __DIR__ . '/hex_laravel_cms.sql';
file_put_contents($sqlFile, implode("\n", $output));

echo "SUCCESS! Exported " . count($output) . " lines to " . $sqlFile . "\n";
echo "File size: " . round(filesize($sqlFile) / 1024, 2) . " KB\n";
