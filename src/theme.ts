export const Theme = {
    colors: {
        background: '#000000', // OLED Black
        neonGreen: '#32D74B',  // USD / Guardar (Apple Green)
        neonBlue: '#0A84FF',   // VES / Secundario (Apple Blue)
        neonRed: '#FF453A',    // Eliminar / Alertas (Apple Red)
        glassBorder: 'rgba(255, 255, 255, 0.1)',
        textPrimary: '#FFFFFF',
        textSecondary: 'rgba(255, 255, 255, 0.6)',
    },
    glass: {
        tint: 'dark' as const,
        intensity: 70,
        style: {
            borderRadius: 24,
            borderWidth: 0.5,
            borderColor: 'rgba(255, 255, 255, 0.1)',
            overflow: 'hidden' as const, // Obligatorio para que el BlurView recorte bien los bordes
        }
    },
    typography: {
        regular: 'Inter_400Regular',
        semiBold: 'Inter_600SemiBold',
        bold: 'Inter_700Bold',
    }
};
