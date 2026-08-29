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
            Section::make('Photos Avant')->schema([
                Forms\Components\FileUpload::make('photos_avant')
                    ->label('Photos avant travaux')
                    ->image()
                    ->multiple()
                    ->reorderable()
                    ->disk('public')
                    ->directory('realisations/avant')
                    ->imagePreviewHeight('140')
                    ->maxSize(5120)
                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                    ->downloadable()
                    ->columnSpanFull(),
            ]),
            Section::make('Photos Après')->schema([
                Forms\Components\FileUpload::make('photos_apres')
                    ->label('Photos après travaux')
                    ->image()
                    ->multiple()
                    ->reorderable()
                    ->disk('public')
                    ->directory('realisations/apres')
                    ->imagePreviewHeight('140')
                    ->maxSize(5120)
                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                    ->downloadable()
                    ->columnSpanFull(),
            ]),
            Section::make('Rendus 3D')->schema([
                Forms\Components\FileUpload::make('rendus_3d')
                    ->label('Rendus 3D (ArchiCAD / Revit)')
                    ->image()
                    ->multiple()
                    ->reorderable()
                    ->disk('public')
                    ->directory('realisations/rendus3d')
                    ->imagePreviewHeight('140')
                    ->maxSize(10240)
                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                    ->downloadable()
                    ->columnSpanFull(),
            ]),
            Section::make('Publication')->schema([
                Forms\Components\Toggle::make('publie')->default(true),
                Forms\Components\TextInput::make('ordre')->numeric()->default(0),
            ])->columns(2),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\ImageColumn::make('photos_avant')
                ->label('Aperçu')
                ->disk('public')
                ->square()
                ->size(50)
                ->stacked()
                ->limit(1),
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
