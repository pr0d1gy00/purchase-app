import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Theme } from './src/theme';
import { DatabaseProvider } from '@nozbe/watermelondb/DatabaseProvider';
import { database } from './src/database';
import { PurchaseGroup } from './src/database/models/PurchaseGroup'; // <-- Importamos el modelo
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  // Función constructora de Mocks
  const handleMockData = async () => {
    try {
      // WatermelonDB requiere que toda escritura se haga adentro de un bloque .write()
      await database.write(async () => {
        const collection = database.collections.get<PurchaseGroup>('purchase_groups');

        await collection.create(group => {
          group.name = 'Supermercado - Compra Mensual 🛒';
          group.userId = 'mock_user_1';
        });

        await collection.create(group => {
          group.name = 'Viaje a Bariloche ⛷️';
          group.userId = 'mock_user_1';
        });

        await collection.create(group => {
          group.name = 'Remodelación de la cocina 🔨';
          group.userId = 'mock_user_1';
        });
      });

      // No pusimos ningún Alert, queremos que la pantalla reaccione sola
    } catch (error: any) {
      Alert.alert('Error al crear mocks', error.message);
    }
  };

  return (
    <DatabaseProvider database={database}>
      <View style={styles.container}>
        <StatusBar style="light" />

        <HomeScreen />

        {/* Cambiamos el botón para que dispare los datos falsos */}
        <TouchableOpacity style={styles.floatingButton} onPress={handleMockData} activeOpacity={0.8}>
          <Text style={styles.floatingButtonText}>Inyectar Datos Falsos</Text>
        </TouchableOpacity>

      </View>
    </DatabaseProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: Theme.colors.neonBlue,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 30,
    shadowColor: Theme.colors.neonBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  floatingButtonText: {
    fontFamily: Theme.typography.bold,
    color: '#000000',
    fontSize: 16,
  }
});
