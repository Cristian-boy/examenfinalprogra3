import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { theme } from '../theme/theme';

export default function TaskItem({ task, onEdit, onDelete }) {
  const isCompleted = task.completada === 1;

  return (
    <View style={styles.item}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={[styles.title, isCompleted && styles.completed]}>
            {task.titulo}
          </Text>

          {!!task.descripcion && (
            <Text style={styles.description}>{task.descripcion}</Text>
          )}
        </View>

        <View
          style={[
            styles.statusBadge,
            isCompleted ? styles.statusBadgeDone : styles.statusBadgePending,
          ]}
        >
          <Text
            style={[
              styles.statusBadgeText,
              isCompleted ? styles.statusDoneText : styles.statusPendingText,
            ]}
          >
            {isCompleted ? 'Completada' : 'Pendiente'}
          </Text>
        </View>
      </View>

      <View style={styles.metaRow}>
        {!!task.fecha && (
          <View style={styles.metaPill}>
            <Text style={styles.metaLabel}>Fecha</Text>
            <Text style={styles.metaValue}>{task.fecha}</Text>
          </View>
        )}

        <View style={styles.metaPill}>
          <Text style={styles.metaLabel}>Estado</Text>
          <Text style={styles.metaValue}>
            {isCompleted ? 'Lista' : 'En proceso'}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => onEdit(task)}
        >
          <Text style={[styles.actionText, styles.editText]}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => onDelete(task.id)}
        >
          <Text style={[styles.actionText, styles.deleteText]}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: theme.colors.surfaceSoft,
    padding: 18,
    marginBottom: 12,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.soft,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: theme.colors.muted,
  },
  description: {
    marginTop: 8,
    color: theme.colors.muted,
    lineHeight: 21,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusBadgeDone: {
    backgroundColor: theme.colors.successSoft,
    borderColor: 'rgba(22, 163, 74, 0.20)',
  },
  statusBadgePending: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.borderStrong,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statusDoneText: {
    color: theme.colors.successText,
  },
  statusPendingText: {
    color: theme.colors.primaryStrong,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
  },
  metaPill: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  metaLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  editButton: {
    borderColor: theme.colors.borderStrong,
    backgroundColor: theme.colors.primarySoft,
  },
  deleteButton: {
    borderColor: 'rgba(220, 38, 38, 0.18)',
    backgroundColor: theme.colors.dangerSoft,
  },
  actionText: {
    fontWeight: '700',
    fontSize: 14,
  },
  editText: {
    color: theme.colors.primaryStrong,
  },
  deleteText: {
    color: theme.colors.dangerText,
  },
});
