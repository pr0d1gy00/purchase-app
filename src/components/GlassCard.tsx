import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { Theme } from '../theme';

interface GlassCardProps {
    children: ReactNode;
}

export function GlassCard({ children }: GlassCardProps) {
    return (
        <BlurView
            tint={Theme.glass.tint}
            intensity={Theme.glass.intensity}
            style={[styles.card, Theme.glass.style]}
        >
            <View style={styles.content}>
                {children}
            </View>
        </BlurView>
    );
}

const styles = StyleSheet.create({
    card: {
        margin: 16,
    },
    content: {
        padding: 24, // Espacio interno para que el texto respire
    }
});
