import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Modal,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

import {
  initDatabase,
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getDatabaseSnapshot,
} from '../db/database';

import {
  configureNotifications,
  showTaskNotification,
} from '../services/notifications';
import { theme } from '../theme/theme';

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isInspectorVisible, setIsInspectorVisible] = useState(false);
  const [isInspectorLoading, setIsInspectorLoading] = useState(false);
  const [databaseSnapshot, setDatabaseSnapshot] = useState(null);
  const [lastInspectionAt, setLastInspectionAt] = useState(null);
  const completedTasks = tasks.filter((task) => task.completada === 1).length;
  const pendingTasks = tasks.length - completedTasks;

  useEffect(() => {
    startApp();
  }, []);

  const startApp = async () => {
    await configureNotifications();
    await initDatabase();
    await loadTasks();
  };

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  const handleSave = async (taskData) => {
    if (selectedTask) {
      await updateTask(selectedTask.id, taskData);

      await showTaskNotification(
        'Tarea actualizada',
        `Se actualizó: ${taskData.titulo}`
      );

      setSelectedTask(null);
    } else {
      await createTask(taskData);

      await showTaskNotification(
        'Nueva tarea guardada',
        `Se creó: ${taskData.titulo}`
      );
    }

    await loadTasks();
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Eliminar tarea',
      '¿Deseas eliminar este registro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteTask(id);
            await loadTasks();
          },
        },
      ]
    );
  };

  const openInspector = async () => {
    setIsInspectorVisible(true);
    setIsInspectorLoading(true);

    try {
      const snapshot = await getDatabaseSnapshot();
      setDatabaseSnapshot(snapshot);
      setLastInspectionAt(new Date().toLocaleTimeString());
    } catch (error) {
      Alert.alert(
        'Inspector SQLite',
        'No fue posible leer los datos de SQLite en este momento.'
      );
    } finally {
      setIsInspectorLoading(false);
    }
  };

  const renderHeader = () => (
    <>
      <View style={styles.heroCard}>
        <Text style={styles.eyebrow}>SQLite + Notificaciones</Text>
        <Text style={styles.heroTitle}>
          Organiza tus actividades con una interfaz mas clara y profesional.
        </Text>
        <Text style={styles.heroDescription}>
          Guarda tareas en el dispositivo, actualizalas cuando cambien y
          manten un seguimiento rapido desde un solo panel.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{tasks.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>{completedTasks}</Text>
            <Text style={styles.statLabel}>Completadas</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>{pendingTasks}</Text>
            <Text style={styles.statLabel}>Pendientes</Text>
          </View>
        </View>

        <View style={styles.heroActions}>
          <TouchableOpacity
            style={[styles.heroButton, styles.heroPrimaryButton]}
            onPress={openInspector}
          >
            <Text style={[styles.heroButtonText, styles.heroPrimaryText]}>
              Ver datos SQLite
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.heroButton, styles.heroSecondaryButton]}
            onPress={loadTasks}
          >
            <Text style={[styles.heroButtonText, styles.heroSecondaryText]}>
              Refrescar
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <TaskForm
        onSave={handleSave}
        selectedTask={selectedTask}
        onCancel={() => setSelectedTask(null)}
      />

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionEyebrow}>Registro local</Text>
          <Text style={styles.sectionTitle}>Listado de tareas</Text>
        </View>

        <View style={styles.counterPill}>
          <Text style={styles.counterText}>
            {tasks.length} {tasks.length === 1 ? 'tarea' : 'tareas'}
          </Text>
        </View>
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <Modal
        visible={isInspectorVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIsInspectorVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderContent}>
                <Text style={styles.modalEyebrow}>Inspector SQLite</Text>
                <Text style={styles.modalTitle}>Datos guardados en la base local</Text>
              </View>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setIsInspectorVisible(false)}
              >
                <Text style={styles.closeButtonText}>Cerrar</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalStatsRow}>
              <View style={styles.modalStatCard}>
                <Text style={styles.modalStatLabel}>Base</Text>
                <Text style={styles.modalStatValue}>
                  {databaseSnapshot?.databaseName ?? 'tareas.db'}
                </Text>
              </View>

              <View style={styles.modalStatCard}>
                <Text style={styles.modalStatLabel}>Tabla</Text>
                <Text style={styles.modalStatValue}>
                  {databaseSnapshot?.tableName ?? 'tareas'}
                </Text>
              </View>
            </View>

            <View style={styles.modalStatsRow}>
              <View style={styles.modalStatCard}>
                <Text style={styles.modalStatLabel}>Registros</Text>
                <Text style={styles.modalStatNumber}>
                  {databaseSnapshot?.total ?? 0}
                </Text>
              </View>

              <View style={styles.modalStatCard}>
                <Text style={styles.modalStatLabel}>Completadas</Text>
                <Text style={styles.modalStatNumber}>
                  {databaseSnapshot?.completed ?? 0}
                </Text>
              </View>

              <View style={styles.modalStatCard}>
                <Text style={styles.modalStatLabel}>Pendientes</Text>
                <Text style={styles.modalStatNumber}>
                  {databaseSnapshot?.pending ?? 0}
                </Text>
              </View>
            </View>

            <View style={styles.inspectorBanner}>
              <Text style={styles.inspectorBannerTitle}>
                Consulta directa desde SQLite
              </Text>
              <Text style={styles.inspectorBannerText}>
                Esta vista te ayuda a demostrar que los datos fueron leidos desde
                la base local del dispositivo.
              </Text>
              {!!lastInspectionAt && (
                <Text style={styles.inspectorTimestamp}>
                  Ultima lectura: {lastInspectionAt}
                </Text>
              )}
            </View>

            {isInspectorLoading ? (
              <View style={styles.loadingState}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
                <Text style={styles.loadingText}>Leyendo registros...</Text>
              </View>
            ) : (
              <ScrollView
                style={styles.rowsScroll}
                contentContainerStyle={styles.rowsContent}
                showsVerticalScrollIndicator={false}
              >
                {databaseSnapshot?.rows?.length ? (
                  databaseSnapshot.rows.map((row) => (
                    <View key={row.id} style={styles.rowCard}>
                      <View style={styles.rowTop}>
                        <Text style={styles.rowId}>ID #{row.id}</Text>
                        <View
                          style={[
                            styles.rowBadge,
                            row.completada === 1
                              ? styles.rowBadgeDone
                              : styles.rowBadgePending,
                          ]}
                        >
                          <Text
                            style={[
                              styles.rowBadgeText,
                              row.completada === 1
                                ? styles.rowBadgeDoneText
                                : styles.rowBadgePendingText,
                            ]}
                          >
                            {row.completada === 1 ? 'Completada' : 'Pendiente'}
                          </Text>
                        </View>
                      </View>

                      <Text style={styles.rowTitle}>{row.titulo}</Text>

                      {!!row.descripcion && (
                        <Text style={styles.rowDescription}>{row.descripcion}</Text>
                      )}

                      <View style={styles.rowMetaWrap}>
                        {!!row.fecha && (
                          <View style={styles.rowMetaPill}>
                            <Text style={styles.rowMetaLabel}>Fecha</Text>
                            <Text style={styles.rowMetaValue}>{row.fecha}</Text>
                          </View>
                        )}

                        <View style={styles.rowMetaPill}>
                          <Text style={styles.rowMetaLabel}>Creado</Text>
                          <Text style={styles.rowMetaValue}>{row.creado_en}</Text>
                        </View>
                      </View>
                    </View>
                  ))
                ) : (
                  <View style={styles.emptyInspectorCard}>
                    <Text style={styles.emptyInspectorTitle}>
                      No hay registros en SQLite
                    </Text>
                    <Text style={styles.emptyInspectorText}>
                      Cuando guardes una tarea, aparecera aqui como evidencia de
                      que la base local esta almacenando informacion.
                    </Text>
                  </View>
                )}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onEdit={setSelectedTask}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Todavia no hay tareas registradas</Text>
            <Text style={styles.emptyText}>
              Crea tu primera actividad para verla guardada en SQLite y recibir
              una notificacion local.
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 36,
  },
  glowTop: {
    position: 'absolute',
    top: -90,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: theme.colors.backgroundAccent,
    opacity: 0.7,
  },
  glowBottom: {
    position: 'absolute',
    bottom: 90,
    left: -80,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: theme.colors.primarySoft,
  },
  heroCard: {
    backgroundColor: theme.colors.surfaceSoft,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 28,
    padding: 22,
    marginBottom: 18,
    overflow: 'hidden',
    ...theme.shadows.card,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
    marginBottom: 10,
  },
  heroTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 10,
  },
  heroDescription: {
    fontSize: 15,
    lineHeight: 23,
    color: theme.colors.muted,
    marginBottom: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 10,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 18,
    ...theme.shadows.soft,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionEyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: theme.colors.muted,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.text,
  },
  counterPill: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.primaryStrong,
  },
  emptyCard: {
    marginTop: 6,
    padding: 22,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
    ...theme.shadows.soft,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 22,
    color: theme.colors.muted,
  },
  heroButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  heroPrimaryButton: {
    borderColor: theme.colors.borderStrong,
    backgroundColor: theme.colors.primarySoft,
  },
  heroSecondaryButton: {
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  heroButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  heroPrimaryText: {
    color: theme.colors.primaryStrong,
  },
  heroSecondaryText: {
    color: theme.colors.muted,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.30)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 20,
    paddingHorizontal: 18,
    paddingBottom: 28,
    minHeight: '78%',
    maxHeight: '92%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  modalHeaderContent: {
    flex: 1,
  },
  modalEyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.text,
  },
  closeButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
  },
  closeButtonText: {
    color: theme.colors.muted,
    fontWeight: '700',
    fontSize: 13,
  },
  modalStatsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  modalStatCard: {
    flex: 1,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
  },
  modalStatLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: theme.colors.muted,
    marginBottom: 4,
  },
  modalStatValue: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text,
  },
  modalStatNumber: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.text,
  },
  inspectorBanner: {
    marginTop: 6,
    marginBottom: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: theme.colors.primarySoft,
    borderWidth: 1,
    borderColor: theme.colors.borderStrong,
  },
  inspectorBannerTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.colors.primaryStrong,
    marginBottom: 6,
  },
  inspectorBannerText: {
    fontSize: 13,
    lineHeight: 20,
    color: theme.colors.primaryStrong,
  },
  inspectorTimestamp: {
    marginTop: 8,
    fontSize: 12,
    color: theme.colors.primaryStrong,
    fontWeight: '700',
  },
  loadingState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: theme.colors.muted,
    fontWeight: '600',
  },
  rowsScroll: {
    flex: 1,
  },
  rowsContent: {
    paddingBottom: 16,
  },
  rowCard: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
    marginBottom: 12,
    ...theme.shadows.soft,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  rowId: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.muted,
  },
  rowBadge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  rowBadgeDone: {
    backgroundColor: theme.colors.successSoft,
    borderColor: 'rgba(22, 163, 74, 0.20)',
  },
  rowBadgePending: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.borderStrong,
  },
  rowBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  rowBadgeDoneText: {
    color: theme.colors.successText,
  },
  rowBadgePendingText: {
    color: theme.colors.primaryStrong,
  },
  rowTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: 8,
  },
  rowDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: theme.colors.muted,
    marginBottom: 12,
  },
  rowMetaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  rowMetaPill: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  rowMetaLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: theme.colors.muted,
    marginBottom: 4,
  },
  rowMetaValue: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.text,
  },
  emptyInspectorCard: {
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
  },
  emptyInspectorTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: 8,
  },
  emptyInspectorText: {
    fontSize: 14,
    lineHeight: 21,
    color: theme.colors.muted,
  },
});
