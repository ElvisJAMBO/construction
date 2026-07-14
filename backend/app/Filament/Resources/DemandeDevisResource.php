<?php

namespace App\Filament\Resources;

use App\Filament\Resources\DemandeDevisResource\Pages;
use App\Models\DemandeDevis;
use Filament\Actions\EditAction;
use Filament\Forms;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables;
use Filament\Tables\Table;

class DemandeDevisResource extends Resource
{
    protected static ?string $model = DemandeDevis::class;
    protected static \BackedEnum|string|null $navigationIcon = 'heroicon-o-document-text';
    protected static \UnitEnum|string|null $navigationGroup = 'Demandes';
    protected static ?string $label = 'Demande de devis';
    protected static ?string $pluralLabel = 'Demandes de devis';

    public static function form(Schema $form): Schema
    {
        return $form->components([
            Section::make('Client')->schema([
                Forms\Components\TextInput::make('nom')->disabled(),
                Forms\Components\TextInput::make('email')->disabled(),
                Forms\Components\TextInput::make('telephone')->disabled(),
                Forms\Components\Select::make('type')->options(['etude' => 'Étude', 'materiaux' => 'Matériaux'])->disabled(),
            ])->columns(2),
            Section::make('Détails')->schema([
                Forms\Components\Textarea::make('message')->rows(3)->disabled(),
                Forms\Components\TextInput::make('superficie')->disabled(),
                Forms\Components\TextInput::make('type_construction')->disabled(),
                Forms\Components\TextInput::make('budget')->disabled(),
                Forms\Components\TextInput::make('produit')->disabled(),
                Forms\Components\TextInput::make('quantite')->disabled(),
            ])->columns(2),
            Section::make('Traitement admin')->schema([
                Forms\Components\Select::make('statut')->options([
                    'nouveau' => 'Nouveau',
                    'en_cours' => 'En cours',
                    'traite' => 'Traité',
                    'archive' => 'Archivé',
                ]),
                Forms\Components\Textarea::make('notes_admin')->rows(3)->label('Notes internes'),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('created_at')->label('Reçu le')->dateTime('d/m/Y H:i')->sortable(),
            Tables\Columns\TextColumn::make('nom')->searchable(),
            Tables\Columns\TextColumn::make('email')->searchable(),
            Tables\Columns\TextColumn::make('type')->badge(),
            Tables\Columns\TextColumn::make('statut')->badge(),
        ])->defaultSort('created_at', 'desc')
        ->filters([
            Tables\Filters\SelectFilter::make('statut')->options([
                'nouveau' => 'Nouveau',
                'en_cours' => 'En cours',
                'traite' => 'Traité',
                'archive' => 'Archivé',
            ]),
            Tables\Filters\SelectFilter::make('type')->options(['etude' => 'Étude', 'materiaux' => 'Matériaux']),
        ])->actions([
            EditAction::make()->label('Traiter'),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListDemandesDevis::route('/'),
            'edit' => Pages\EditDemandeDevis::route('/{record}/edit'),
        ];
    }
}
