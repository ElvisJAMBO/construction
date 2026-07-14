<?php

namespace App\Filament\Widgets;

use App\Models\DemandeDevis;
use Filament\Actions\Action;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class LatestDemandesWidget extends BaseWidget
{
    protected static ?int $sort = 2;
    protected static ?string $heading = 'Dernières demandes de devis';
    protected int | string | array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->query(DemandeDevis::latest()->limit(8))
            ->columns([
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Reçu le')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
                Tables\Columns\TextColumn::make('nom')
                    ->label('Client')
                    ->searchable(),
                Tables\Columns\TextColumn::make('email')
                    ->label('Email')
                    ->searchable(),
                Tables\Columns\TextColumn::make('telephone')
                    ->label('Téléphone'),
                Tables\Columns\TextColumn::make('type')
                    ->label('Type')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'etude'     => 'primary',
                        'materiaux' => 'warning',
                        default     => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'etude'     => 'Étude',
                        'materiaux' => 'Matériaux',
                        default     => $state,
                    }),
                Tables\Columns\TextColumn::make('statut')
                    ->label('Statut')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'nouveau'  => 'danger',
                        'en_cours' => 'warning',
                        'traite'   => 'success',
                        'archive'  => 'gray',
                        default    => 'gray',
                    })
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'nouveau'  => 'Nouveau',
                        'en_cours' => 'En cours',
                        'traite'   => 'Traité',
                        'archive'  => 'Archivé',
                        default    => $state,
                    }),
            ])
            ->actions([
                Action::make('traiter')
                    ->label('Traiter')
                    ->icon('heroicon-m-pencil-square')
                    ->url(fn (DemandeDevis $record): string => "/admin/demande-devis/{$record->id}/edit"),
            ])
            ->paginated(false);
    }
}
