<?php

use App\Http\Controllers\Api\V1\ArticleController;
use App\Http\Controllers\Api\V1\CategoryController;
use App\Http\Controllers\Api\V1\CfmCalculatorController;
use App\Http\Controllers\Api\V1\DealerApplicationController;
use App\Http\Controllers\Api\V1\NavigationController;
use App\Http\Controllers\Api\V1\PageSectionController;
use App\Http\Controllers\Api\V1\ProductController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\QuoteController;
use App\Http\Controllers\Api\V1\SettingController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| HEX Industrial KSA - RESTful API V1 Routes
|--------------------------------------------------------------------------
|
| Connects the Next.js Headless Frontend with the Laravel 11 CMS backend.
|
*/

Route::prefix('v1')->group(function () {

    // Global Navigation & Footers
    Route::get('/navigation/header', [NavigationController::class, 'header']);
    Route::get('/navigation/footer', [NavigationController::class, 'footer']);

    // Headless Modular Page Sections
    Route::get('/page-sections/{page}', [PageSectionController::class, 'index']);
    Route::get('/page-sections/key/{sectionKey}', [PageSectionController::class, 'show']);

    // Categories
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{slug}', [CategoryController::class, 'show']);

    // Products Catalogue
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{slug}', [ProductController::class, 'show']);

    // Reference Projects & Accreditations
    Route::get('/projects', [ProjectController::class, 'index']);
    Route::get('/projects/{slug}', [ProjectController::class, 'show']);

    // Engineering Bulletin / Blog
    Route::get('/articles', [ArticleController::class, 'index']);
    Route::get('/articles/{slug}', [ArticleController::class, 'show']);

    // CFM Airflow Calculation Engine (Saudi Building Code SBC 501)
    Route::post('/calculator/cfm', [CfmCalculatorController::class, 'calculate']);

    // Engineering Consultation Quotes & BOQ Leads
    Route::post('/quotes', [QuoteController::class, 'store']);

    // Dealer Registration & Official Documents (CR, Tax, National Address)
    Route::post('/dealers/register', [DealerApplicationController::class, 'store']);
    Route::get('/dealers/applications', [DealerApplicationController::class, 'index']);

    // Site-wide Settings & Contacts
    Route::get('/settings', [SettingController::class, 'index']);
});
