module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            ['@babel/plugin-proposal-decorators', { legacy: true }]
        ],
        overrides: [{
            // Usamos una expresión regular en lugar de una función
            // Esto evita que el empaquetador Metro se rompa al leer el archivo
            exclude: /node_modules/,
            plugins: [
                ['@babel/plugin-transform-class-properties', { loose: true }],
                ['@babel/plugin-transform-private-methods', { loose: true }],
                ['@babel/plugin-transform-private-property-in-object', { loose: true }]
            ]
        }]
    };
};
