import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import withObservables from '@nozbe/with-observables';
import { database } from '../database';
import { PurchaseGroup } from '../database/models/PurchaseGroup';
import { GlassCard } from '../components/GlassCard';
import { Theme } from '../theme';

// 1. El Componente Visual (Una sola cajita en la lista)
const GroupItem = ({ group }: { group: PurchaseGroup }) => (
    <GlassCard>
        <Text style={styles.groupName}>{group.name}</Text>
        <Text style={styles.groupDate}>
            Creado el: {new Date(group.createdAt).toLocaleDateString()}
        </Text>
    </GlassCard>
);

// 2. Reactividad Individual: Si el nombre de ESTE grupo cambia, SOLO esta cajita se vuelve a dibujar.
const EnhancedGroupItem = withObservables(['group'], ({ group }) => ({
    group: group.observe(),
}))(GroupItem);

// 3. El Componente de la Pantalla Completa
const HomeScreen = ({ purchaseGroups }: { purchaseGroups: PurchaseGroup[] }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Mis Compras</Text>

            {/* Si no hay datos, mostramos un mensaje lindo */}
            {purchaseGroups.length === 0 ? (
                <Text style={styles.emptyText}>La base de datos está vacía. ¡Sincronizá para traer datos mágicamente!</Text>
            ) : (
                // Si hay datos, encendemos el motor de reciclaje FlatList
                <FlatList
                    data={purchaseGroups}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <EnhancedGroupItem group={item} />}
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
};

// 4. Reactividad Global: Conectamos la pantalla a la consulta de Base de Datos
// Si se agrega o borra un Grupo nuevo, la lista entera se avisa sola
export default withObservables([], () => ({
    purchaseGroups: database.collections.get<PurchaseGroup>('purchase_groups').query().observe(),
}))(HomeScreen);


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60, // Espacio para que no choque con la hora del celular (StatusBar)
    },
    headerTitle: {
        fontFamily: Theme.typography.bold,
        fontSize: 32,
        color: Theme.colors.textPrimary,
        marginLeft: 20,
        marginBottom: 10,
    },
    listContent: {
        paddingBottom: 100, // Espacio al final de la lista para que el último item no quede pegado abajo
    },
    groupName: {
        fontFamily: Theme.typography.bold,
        fontSize: 20,
        color: Theme.colors.textPrimary,
    },
    groupDate: {
        fontFamily: Theme.typography.regular,
        fontSize: 14,
        color: Theme.colors.neonBlue, // Usamos tu Azul iOS para las fechas
        marginTop: 4,
    },
    emptyText: {
        fontFamily: Theme.typography.regular,
        fontSize: 16,
        color: Theme.colors.textSecondary,
        textAlign: 'center',
        marginTop: 60,
        paddingHorizontal: 30,
        lineHeight: 24,
    }
});
