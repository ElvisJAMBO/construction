<?php

namespace App\Filament\Resources;

use App\Filament\Resources\RealisationResource\Pages;
use App\Models\Realisation;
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

class RealisationResource extends Resource
{
    protected static ?string $model = Realisation::class;
    protected static \BackedEnum|string|null $navigationIcon = 'heroicon-o-photo';
    protected static \UnitEnum|string|null $navigationGroup = 'Portfolio';
    protected static ?string $label = 'Réalisation';
    protected static ?string $pluralLabel = 'Réalisations';

    public static function form(Schema $form): Schema
    {
        return $form->components([
            Section::make('Informations')->schema([
                Forms\Components\TextInput::make('titre')->required(),
                Forms\Components\Select::make('categorie')->required()->options([
                    'Bâtiment' => 'Bâtiment',
                    'Infrastructures' => 'Infrastructures',
                    'Aménagement' => 'Aménagement',
                ]),
                Forms\Components\TextInput::make('localisation'),
                Forms\Components\TextInput::make('annee')->numeric()->required(),
            ])->columns(2),
            Section::make('Description')->schema([
                Forms\Components\Textarea::make('description')->required()->rows(4)->columnSpanFull(),
                Forms\Components\TagsInput::make('tags')->columnSpanFull(),
            ]),
            Section::make('Médias')->schema([
                Forms\Components\TagsInput::make('photos_avant')->label('URLs photos Avant'),
                Forms\Components\TagsInput::make('photos_apres')->label('URLs photos Après'),
                Forms\Components\TagsInput::make('rendus_3d')->label('URLs rendus 3D'),
            ])->columns(3),
            Section::make('Publication')->schema([
                Forms\Components\Toggle::make('publie')->default(true),
                Forms\Components\TextInput::make('ordre')->numeric()->default(0),
            ])->columns(2),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('titre')->searchable()->sortable(),
            Tables\Columns\TextColumn::make('categorie')->badge(),
            Tables\Columns\TextColumn::make('localisation'),
            Tables\Columns\TextColumn::make('annee')->sortable(),
            Tables\Columns\IconColumn::make('publie')->boolean(),
        ])->defaultSort('annee', 'desc')
        ->filters([
            Tables\Filters\SelectFilter::make('categorie')->options([
                'Bâtiment' => 'Bâtiment',
                'Infrastructures' => 'Infrastructures',
                'Aménagement' => 'Aménagement',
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
            'index' => Pages\ListRealisations::route('/'),
            'create' => Pages\CreateRealisation::route('/create'),
            'edit' => Pages\EditRealisation::route('/{record}/edit'),
        ];
    }
}
