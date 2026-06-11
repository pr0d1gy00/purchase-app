module.exports = function(api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            ['@babel/plugin-proposal-decorators', { legacy: true }]
        ],
        overrides: [{
            // Usamos un STRING GLOB estricto para que Metro pueda serializarlo 
            // entre hilos sin crashear, y protegemos RN 0.74
            exclude: "**/node_modules/**",
            plugins: [
                ['@babel/plugin-transform-class-properties', { loose: true }],
                ['@babel/plugin-transform-private-methods', { loose: true }],
                ['@babel/plugin-transform-private-property-in-object', { loose: true }]
            ]
        }]
    };
};
