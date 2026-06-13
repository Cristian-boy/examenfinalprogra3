import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Switch,
} from 'react-native';
import { theme } from '../theme/theme';

export default function TaskForm({ onSave, selectedTask, onCancel }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fecha, setFecha] = useState('');
  const [completada, setCompletada] = useState(false);

  useEffect(() => {
    if (selectedTask) {
      setTitulo(selectedTask.titulo);
      setDescripcion(selectedTask.descripcion || '');
      setFecha(selectedTask.fecha || '');
      setCompletada(selectedTask.completada === 1);
    } else {
      clearForm();
    }
  }, [selectedTask]);

  const clearForm = () => {
    setTitulo('');
    setDescripcion('');
    setFecha('');
    setCompletada(false);
  };

  const handleSave = async () => {
    if (!titulo.trim()) {
      alert('El título es obligatorio');
      return;
    }

    await onSave({
      titulo,
      descripcion,
      fecha,
      completada,
    });

    clearForm();
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.headerContent}>
          <Text style={styles.eyebrow}>
            {selectedTask ? 'Modo edicion' : 'Nueva actividad'}
          </Text>
          <Text style={styles.title}>
            {selectedTask ? 'Actualizar tarea' : 'Registrar tarea'}
          </Text>
        </View>

        <View
          style={[
            styles.modePill,
            selectedTask ? styles.editPill : styles.createPill,
          ]}
        >
          <Text
            style={[
              styles.modePillText,
              selectedTask ? styles.editPillText : styles.createPillText,
            ]}
          >
            {selectedTask ? 'Editando' : 'Activa'}
          </Text>
        </View>
      </View>

      <Text style={styles.description}>
        Completa los campos principales y guarda la informacion de manera
        local en el dispositivo.
      </Text>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Titulo</Text>
        <TextInput
          style={styles.input}
          placeholder="Titulo de la tarea"
          placeholderTextColor={theme.colors.placeholder}
          value={titulo}
          onChangeText={setTitulo}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Descripcion</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Agrega un detalle breve"
          placeholderTextColor={theme.colors.placeholder}
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Fecha</Text>
        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 13/06/2026"
          placeholderTextColor={theme.colors.placeholder}
          value={fecha}
          onChangeText={setFecha}
        />
      </View>

      {selectedTask && (
        <View style={styles.switchRow}>
          <View>
            <Text style={styles.switchLabel}>Estado de la tarea</Text>
            <Text style={styles.switchText}>
              Marca la actividad como completada cuando ya este lista.
            </Text>
          </View>
          <Switch value={completada} onValueChange={setCompletada} />
        </View>
      )}

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[
            styles.button,
            styles.primaryButton,
            !selectedTask && styles.singleButton,
          ]}
          onPress={handleSave}
        >
          <Text style={[styles.buttonText, styles.primaryButtonText]}>
            {selectedTask ? 'Guardar cambios' : 'Guardar tarea'}
          </Text>
        </TouchableOpacity>

        {selectedTask && (
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={onCancel}
          >
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>
              Cancelar
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surfaceSoft,
    padding: 20,
    marginBottom: 20,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 10,
  },
  headerContent: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.text,
  },
  modePill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  createPill: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.borderStrong,
  },
  editPill: {
    backgroundColor: theme.colors.successSoft,
    borderColor: 'rgba(22, 163, 74, 0.20)',
  },
  modePillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  createPillText: {
    color: theme.colors.primaryStrong,
  },
  editPillText: {
    color: theme.colors.successText,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: theme.colors.muted,
    marginBottom: 18,
  },
  fieldGroup: {
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
  },
  textArea: {
    height: 96,
    textAlignVertical: 'top',
  },
  switchRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 18,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text,
  },
  switchText: {
    fontSize: 13,
    color: theme.colors.muted,
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  singleButton: {
    flex: 0,
    width: '100%',
  },
  primaryButton: {
    borderColor: theme.colors.borderStrong,
    backgroundColor: theme.colors.primarySoft,
  },
  secondaryButton: {
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  buttonText: {
    fontWeight: '700',
    fontSize: 15,
  },
  primaryButtonText: {
    color: theme.colors.primaryStrong,
  },
  secondaryButtonText: {
    color: theme.colors.muted,
  },
});
