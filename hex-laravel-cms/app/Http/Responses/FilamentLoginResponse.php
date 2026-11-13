<?php

namespace App\Http\Responses;

use Filament\Facades\Filament;
use Filament\Http\Responses\Auth\Contracts\LoginResponse as LoginResponseContract;
use Illuminate\Http\RedirectResponse;
use Livewire\Features\SupportRedirects\Redirector;

class FilamentLoginResponse implements LoginResponseContract
{
    /**
     * Create an HTTP response that represents the object.
     *
     * Staff login must always land directly on the admin dashboard,
     * discarding any previous restricted intended URL (e.g. /admin/internal-users)
     * so that users with restricted roles are never blocked with a 403 upon logging in.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse|\Livewire\Features\SupportRedirects\Redirector
     */
    public function toResponse($request): RedirectResponse | Redirector
    {
        // Discard any stale or unauthorized intended URL
        session()->forget('url.intended');

        return redirect()->to(Filament::getUrl());
    }
}
