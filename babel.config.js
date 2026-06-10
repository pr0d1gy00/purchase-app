module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            // Este plugin es vital para que WatermelonDB entienda las Clases
            ['@babel/plugin-proposal-decorators', { legacy: true }]
        ]
    };
};
