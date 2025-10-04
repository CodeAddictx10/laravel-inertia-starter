<?php

return [
    'insert_activations_only' => false,
    'countries' => [
        'activation' => [
            'default' => true,
            'only' => [
                'iso2' => [],
                'iso3' => [],
            ],
            'except' => [
                'iso2' => [],
                'iso3' => [],
            ],
        ],
        'chunk_length' => 500,
    ],

    'states' => [
        'activation' => [
            'default' => true,
        ],
        'chunk_length' => 500,
    ],

    'cities' => [
        'activation' => [
            'default' => true,
        ],
        'chunk_length' => 500,
    ],
];
