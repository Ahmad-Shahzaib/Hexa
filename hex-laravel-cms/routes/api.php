<?php

use App\Http\Controllers\Api\V1\ArticleController;
use App\Http\Controllers\Api\V1\CategoryController;
use App\Http\Controllers\Api\V1\CfmCalculatorController;
use App\Http\Controllers\Api\V1\CustomerAuthController;
use App\Http\Controllers\Api\V1\CustomerPortalController;
use App\Http\Controllers\Api\V1\DealerApplicationController;
use App\Http\Controllers\Api\V1\NavigationController;
use App\Http\Controllers\Api\V1\PageSectionController;
use App\Http\Controllers\Api\V1\ProductController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\QuoteController;
use App\Http\Controllers\Api\V1\SearchController;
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

    // Global Site Search
    Route::get('/search', [SearchController::class, 'index']);

    // CFM Airflow Calculation Engine (Saudi Building Code SBC 501)
    Route::post('/calculator/cfm', [CfmCalculatorController::class, 'calculate']);

    // Engineering Consultation Quotes & BOQ Leads
    Route::post('/quotes', [QuoteController::class, 'store']);

    // Dealer Registration & Official Documents (CR, Tax, National Address)
    Route::post('/dealers/register', [DealerApplicationController::class, 'store']);
    Route::get('/dealers/applications', [DealerApplicationController::class, 'index']);

    // Site-wide Settings & Contacts
    Route::get('/settings', [SettingController::class, 'index']);

    // Customer Authentication & Public Registration
    Route::post('/customer/register', [CustomerAuthController::class, 'register']);
    Route::post('/customer/login', [CustomerAuthController::class, 'login']);
    Route::post('/customer/verify-email', [CustomerAuthController::class, 'verifyEmail']);
    Route::post('/customer/resend-verification', [CustomerAuthController::class, 'resendVerification']);
    Route::post('/customer/forgot-password', [CustomerAuthController::class, 'forgotPassword']);
    Route::post('/customer/reset-password', [CustomerAuthController::class, 'resetPassword']);

    // Authenticated Customer Portal
    Route::middleware('auth:sanctum')->prefix('customer')->group(function () {
        Route::get('/me', [CustomerAuthController::class, 'me']);
        Route::post('/logout', [CustomerAuthController::class, 'logout']);
        Route::get('/inquiries', [CustomerPortalController::class, 'inquiries']);
        Route::post('/cfm/save', [CustomerPortalController::class, 'saveCfm']);
        Route::get('/cfm', [CustomerPortalController::class, 'savedCfm']);
        Route::delete('/cfm/{id}', [CustomerPortalController::class, 'deleteCfm']);
        Route::get('/pdf-exports', [CustomerPortalController::class, 'pdfExports']);
        Route::post('/pdf-exports', [CustomerPortalController::class, 'storePdfExport']);
        Route::get('/pdf-exports/{id}/file', [CustomerPortalController::class, 'downloadPdfExport']);
        Route::delete('/pdf-exports/{id}', [CustomerPortalController::class, 'deletePdfExport']);
    });
});
