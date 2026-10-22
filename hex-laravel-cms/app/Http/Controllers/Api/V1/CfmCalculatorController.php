<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\CfmCalculatorRequest;
use App\Services\CfmCalculationService;
use Illuminate\Http\JsonResponse;

class CfmCalculatorController extends Controller
{
    /**
     * Compute CFM airflow sizing and recommend matching HEX equipment.
     */
    public function calculate(CfmCalculatorRequest $request, CfmCalculationService $service): JsonResponse
    {
        $validated = $request->validated();

        $result = $service->calculate(
            (float) $validated['length'],
            (float) $validated['width'],
            (float) $validated['height'],
            (int) $validated['ach']
        );

        return response()->json([
            'success' => true,
            'message' => 'CFM calculated successfully according to SBC 501 / ASHRAE 62.2',
            'data' => $result,
        ]);
    }
}
