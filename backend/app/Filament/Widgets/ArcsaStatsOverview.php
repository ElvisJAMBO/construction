<?php

namespace App\Filament\Widgets;

use App\Models\DemandeDevis;
use App\Models\MessageContact;
use App\Models\Produit;
use App\Models\Realisation;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class ArcsaStatsOverview extends BaseWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $devisNouveaux   = DemandeDevis::where('statut', 'nouveau')->count();
        $devisTotal      = DemandeDevis::count();
        $messagesNonLus  = MessageContact::where('lu', false)->count();
        $messagesTotal   = MessageContact::count();
        $produitsActifs  = Produit::where('actif', true)->count();
        $realisations    = Realisation::where('publie', true)->count();

        return [
            Stat::make('Demandes de devis', $devisTotal)
                ->description($devisNouveaux . ' nouvelles en attente')
                ->descriptionIcon($devisNouveaux > 0 ? 'heroicon-m-arrow-trending-up' : 'heroicon-m-check-circle')
                ->color($devisNouveaux > 0 ? 'warning' : 'success')
                ->icon('heroicon-o-document-text')
                ->url('/admin/demande-devis'),

            Stat::make('Messages Contact', $messagesTotal)
                ->description($messagesNonLus . ' non lus')
                ->descriptionIcon($messagesNonLus > 0 ? 'heroicon-m-envelope' : 'heroicon-m-check-circle')
                ->color($messagesNonLus > 0 ? 'danger' : 'success')
                ->icon('heroicon-o-envelope')
                ->url('/admin/message-contacts'),

            Stat::make('Produits au catalogue', $produitsActifs)
                ->description('Produits actifs en ligne')
                ->descriptionIcon('heroicon-m-cube')
                ->color('primary')
                ->icon('heroicon-o-cube')
                ->url('/admin/produits'),

            Stat::make('Réalisations publiées', $realisations)
                ->description('Dans le portfolio')
                ->descriptionIcon('heroicon-m-photo')
                ->color('primary')
                ->icon('heroicon-o-photo')
                ->url('/admin/realisations'),
        ];
    }
}
