<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProduitResource\Pages;
use App\Models\Produit;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\EditAction;
use Filament\Forms;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables;
use Filament\Tables\Table;

class ProduitResource extends Resource
{
    protected static ?string $model = Produit::class;
    protected static \BackedEnum|string|null $navigationIcon = 'heroicon-o-cube';
    protected static \UnitEnum|string|null $navigationGroup = 'Catalogue';
    protected static ?string $label = 'Produit';
    protected static ?string $pluralLabel = 'Produits';

    public static function form(Schema $form): Schema
    {
        return $form->components([
            Section::make('Identification')->schema([
                Forms\Components\TextInput::make('ref')->required()->unique(ignoreRecord: true)->label('Référence'),
                Forms\Components\TextInput::make('nom')->required()->label('Nom du produit'),
                Forms\Components\Select::make('categorie')->required()->options([
                    'Blocs & Parpaings' => 'Blocs & Parpaings',
                    'Dalles & Dallages' => 'Dalles & Dallages',
                    'Voirie & Assainissement' => 'Voirie & Assainissement',
                    'Pavés & Revêtements' => 'Pavés & Revêtements',
                ]),
                Forms\Components\TextInput::make('unite')->required()->label('Unité de vente'),
                Forms\Components\TextInput::make('prix_unitaire')->numeric()->label('Prix unitaire (FCFA)'),
            ])->columns(2),
            Section::make('Photo du produit')->schema([
                Forms\Components\FileUpload::make('image')
                    ->label('Image principale')
                    ->image()
                    ->disk('public')
                    ->directory('produits')
                    ->imagePreviewHeight('200')
                    ->maxSize(3072)
                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                    ->downloadable()
                    ->columnSpanFull(),
            ]),
            Section::make('Description')->schema([
                Forms\Components\Textarea::make('description')->required()->rows(3),
                Forms\Components\Repeater::make('specifications')->schema([
                    Forms\Components\TextInput::make('spec')->label('Spécification'),
                ])->label('Spécifications techniques')->columnSpanFull(),
            ]),
            Section::make('Paramètres')->schema([
                Forms\Components\Toggle::make('actif')->default(true),
                Forms\Components\TextInput::make('ordre')->numeric()->default(0),
            ])->columns(2),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\ImageColumn::make('image')
                ->label('Photo')
                ->disk('public')
                ->square()
                ->size(50),
            Tables\Columns\TextColumn::make('ref')->searchable()->sortable(),
            Tables\Columns\TextColumn::make('nom')->searchable()->sortable(),
            Tables\Columns\TextColumn::make('categorie')->badge(),
            Tables\Columns\TextColumn::make('unite'),
            Tables\Columns\TextColumn::make('prix_unitaire')->label('Prix (FCFA)')->numeric()->sortable(),
            Tables\Columns\IconColumn::make('actif')->boolean(),
        ])->filters([
            Tables\Filters\SelectFilter::make('categorie')->options([
                'Blocs & Parpaings' => 'Blocs & Parpaings',
                'Dalles & Dallages' => 'Dalles & Dallages',
                'Voirie & Assainissement' => 'Voirie & Assainissement',
                'Pavés & Revêtements' => 'Pavés & Revêtements',
            ]),
        ])->actions([
            EditAction::make(),
            DeleteAction::make(),
        ])->bulkActions([
            BulkActionGroup::make([
                DeleteBulkAction::make(),
            ]),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProduits::route('/'),
            'create' => Pages\CreateProduit::route('/create'),
            'edit' => Pages\EditProduit::route('/{record}/edit'),
        ];
    }
}
