<?php

namespace App\Filament\Widgets;

use App\Models\MessageContact;
use Filament\Actions\Action;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class LatestMessagesWidget extends BaseWidget
{
    protected static ?int $sort = 3;
    protected static ?string $heading = 'Derniers messages contact';
    protected int | string | array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->query(MessageContact::latest()->limit(5))
            ->columns([
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Reçu le')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),
                Tables\Columns\TextColumn::make('nom')
                    ->label('Nom')
                    ->searchable(),
                Tables\Columns\TextColumn::make('email')
                    ->label('Email'),
                Tables\Columns\TextColumn::make('telephone')
                    ->label('Téléphone'),
                Tables\Columns\TextColumn::make('message')
                    ->label('Message')
                    ->limit(60),
                Tables\Columns\IconColumn::make('lu')
                    ->label('Lu')
                    ->boolean(),
            ])
            ->actions([
                Action::make('voir')
                    ->label('Voir')
                    ->icon('heroicon-m-eye')
                    ->url(fn (MessageContact $record): string => "/admin/message-contacts/{$record->id}/edit"),
            ])
            ->paginated(false);
    }
}
