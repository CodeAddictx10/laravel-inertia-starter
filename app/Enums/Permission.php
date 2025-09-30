<?php

namespace App\Enums;

enum Permission: string
{
    case CAN_VIEW_USERS = 'can view users';
    case CAN_CREATE_USERS = 'can create users';
    case CAN_EDIT_USERS = 'can edit users';
    case CAN_DELETE_USERS = 'can delete users';
    case CAN_VIEW_BANKS = 'can view banks';
    case CAN_VIEW_VEHICLES = 'can view vehicles';
    case CAN_VIEW_ADDRESS = 'can view address';

    case CAN_VIEW_PRODUCTS = 'can view products';
    case CAN_CREATE_PRODUCTS = 'can create products';
    case CAN_EDIT_PRODUCTS = 'can edit products';
    case CAN_DELETE_PRODUCTS = 'can delete products';

    case CAN_VIEW_SERVICES = 'can view services';
    case CAN_CREATE_SERVICES = 'can create services';
    case CAN_EDIT_SERVICES = 'can edit services';
    case CAN_DELETE_SERVICES = 'can delete services';

    case CAN_VIEW_TRANSACTIONS = 'can view transactions';

    case CAN_VIEW_ORDERS = 'can view orders';
    case CAN_EDIT_ORDERS = 'can edit orders';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
