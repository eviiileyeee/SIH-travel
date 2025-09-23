import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, FAB, Portal, Dialog, TextInput, Button, Chip } from 'react-native-paper';
import { useApp } from '../context/AppContext';
import { Trip, DiaryEntry } from '../types';

type TripWithEntry = Trip & { diaryEntry?: DiaryEntry };

export default function DiaryScreen(): React.ReactElement {
  const { trips, diaryEntries, addDiaryEntry } = useApp();
  const [showDialog, setShowDialog] = useState<boolean>(false);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [mood, setMood] = useState<string>('');
  const [note, setNote] = useState<string>('');

  const moods = ['😊', '😍', '😓', '😴', '🙏', '💼', '🚶', '🏍️', '🎉', '😔'] as const;

  const handleAddEntry = () => {
    if (!selectedTrip || !mood) {
      Alert.alert('Error', 'Please select a trip and mood');
      return;
    }

    addDiaryEntry({
      tripId: selectedTrip.id,
      mood,
      note,
      date: new Date().toISOString(),
    });

    setShowDialog(false);
    setSelectedTrip(null);
    setMood('');
    setNote('');
    Alert.alert('Success', 'Diary entry added!');
  };

  const tripsWithEntries: TripWithEntry[] = trips.map((trip) => ({
    ...trip,
    diaryEntry: diaryEntries.find((entry) => entry.tripId === trip.id),
  }));

  const topTrips: Trip[] = (Array.isArray(trips) ? trips.slice(0, 3) : []) as Trip[];
  const selectedTripId: number | null = selectedTrip ? selectedTrip.id : null;

  const renderTrip = ({ item }: { item: TripWithEntry }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.tripHeader}>
          <Title style={styles.tripTitle}>{item.origin} → {item.destination}</Title>
          {item.diaryEntry && (
            <Chip style={styles.moodChip}>
              {item.diaryEntry.mood}
            </Chip>
          )}
        </View>
        
        <View style={styles.tripInfo}>
          <Paragraph>📅 {item.date} • ⏰ {item.time}</Paragraph>
          <Paragraph>🚌 {item.mode} • 📏 {item.distance}</Paragraph>
        </View>
        
        {item.diaryEntry ? (
          <View style={styles.diaryEntry}>
            <Paragraph style={styles.noteText}>"{item.diaryEntry.note}"</Paragraph>
          </View>
        ) : (
          <Button 
            mode="outlined" 
            onPress={() => {
              setSelectedTrip(item);
              setShowDialog(true);
            }}
            style={styles.addButton}
            compact
          >
            Add Diary Entry
          </Button>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={tripsWithEntries}
        renderItem={renderTrip}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setShowDialog(true)}
      />

      <Portal>
        <Dialog visible={showDialog} onDismiss={() => setShowDialog(false)}>
          <Dialog.Title>Add Diary Entry</Dialog.Title>
          <Dialog.Content>
            {!selectedTrip && (
              <View>
                <Paragraph>Select a trip:</Paragraph>
                {topTrips.map((trip: Trip) => {
                  const isSelected = selectedTripId === trip.id;
                  return (
                    <Button
                      key={String(trip.id)}
                      mode="outlined"
                      onPress={() => setSelectedTrip(trip)}
                      style={[
                        styles.tripSelectButton,
                        isSelected ? styles.selectedTrip : undefined,
                      ]}
                    >
                      {trip.origin} → {trip.destination}
                    </Button>
                  );
                })}
              </View>
            )}
            
            {selectedTrip && (
              <View>
                <Paragraph>Trip: {selectedTrip.origin} → {selectedTrip.destination}</Paragraph>
                
                <Paragraph style={styles.moodLabel}>Select your mood:</Paragraph>
                <View style={styles.moodContainer}>
                  {moods.map((moodOption) => (
                    <Button
                      key={moodOption}
                      mode={mood === moodOption ? 'contained' : 'outlined'}
                      onPress={() => setMood(moodOption)}
                      style={styles.moodButton}
                      compact
                    >
                      {moodOption}
                    </Button>
                  ))}
                </View>
                
                <TextInput
                  label="Add a note (optional)"
                  value={note}
                  onChangeText={setNote}
                  multiline
                  numberOfLines={3}
                  style={styles.noteInput}
                />
              </View>
            )}
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowDialog(false)}>Cancel</Button>
            {selectedTrip && <Button onPress={handleAddEntry}>Add Entry</Button>}
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
    elevation: 4,
  },
  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tripTitle: {
    flex: 1,
    fontSize: 16,
  },
  moodChip: {
    backgroundColor: '#e1f5fe',
  },
  tripInfo: {
    marginBottom: 12,
  },
  diaryEntry: {
    backgroundColor: '#f3e5f5',
    padding: 12,
    borderRadius: 8,
  },
  noteText: {
    fontStyle: 'italic',
    color: '#4a148c',
  },
  addButton: {
    borderColor: '#6200ea',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ea',
  },
  tripSelectButton: {
    marginBottom: 8,
  },
  selectedTrip: {
    backgroundColor: '#e1f5fe',
  },
  moodLabel: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  moodButton: {
    margin: 4,
  },
  noteInput: {
    marginTop: 8,
  },
});


