<?php

namespace App\Filament\Resources;

use App\Filament\Resources\MessageContactResource\Pages;
use App\Models\MessageContact;
use Filament\Actions\EditAction;
use Filament\Forms;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables;
use Filament\Tables\Table;

class MessageContactResource extends Resource
{
    protected static ?string $model = MessageContact::class;
    protected static \BackedEnum|string|null $navigationIcon = 'heroicon-o-envelope';
    protected static \UnitEnum|string|null $navigationGroup = 'Demandes';
    protected static ?string $label = 'Message';
    protected static ?string $pluralLabel = 'Messages Contact';

    public static function form(Schema $form): Schema
    {
        return $form->components([
            Section::make('Expéditeur')->schema([
                Forms\Components\TextInput::make('nom')->disabled(),
                Forms\Components\TextInput::make('email')->disabled(),
                Forms\Components\TextInput::make('telephone')->disabled(),
            ])->columns(3),
            Section::make('Message')->schema([
                Forms\Components\Textarea::make('message')->rows(5)->disabled()->columnSpanFull(),
            ]),
            Section::make('Traitement')->schema([
                Forms\Components\Toggle::make('lu')->label('Marquer comme lu'),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('created_at')->label('Reçu le')->dateTime('d/m/Y H:i')->sortable(),
            Tables\Columns\TextColumn::make('nom')->searchable(),
            Tables\Columns\TextColumn::make('email')->searchable(),
            Tables\Columns\TextColumn::make('message')->limit(60),
            Tables\Columns\IconColumn::make('lu')->boolean()->label('Lu'),
        ])->defaultSort('created_at', 'desc')
        ->actions([
            EditAction::make()->label('Voir'),
        ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListMessagesContact::route('/'),
            'edit' => Pages\EditMessageContact::route('/{record}/edit'),
        ];
    }
}
