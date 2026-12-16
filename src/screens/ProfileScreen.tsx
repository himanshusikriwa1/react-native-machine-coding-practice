import { Building2, Mail, MapPin, Phone } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Button, Card, Dialog, Divider, Portal, Switch, Text, useTheme } from 'react-native-paper';

import { ErrorState, LoadingState } from '../components/StateViews';
import { usePractice } from '../context/PracticeContext';
import { ALL_EXERCISES } from '../interview/questions';
import { getErrorMessage, isRequestCancelled } from '../services/apiClient';
import { getUserById } from '../services/userService';
import { spacing } from '../theme';
import type { User } from '../types';
import { formatSeconds } from '../utils/format';

const DEMO_USER_ID = 1;

function InfoRow({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <View style={styles.infoRow}>
      {icon}
      <Text variant="bodyMedium" style={styles.flex}>
        {text}
      </Text>
    </View>
  );
}

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { solutionsUnlocked, setSolutionsUnlocked, attempts, clearHistory } = usePractice();

  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [dialog, setDialog] = useState<'reveal' | 'clear' | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setError(null);
    setUser(null);
    getUserById(DEMO_USER_ID, controller.signal)
      .then(setUser)
      .catch((requestError) => {
        if (!isRequestCancelled(requestError)) setError(getErrorMessage(requestError));
      });
    return () => controller.abort();
  }, [reloadCount]);

  const totalSeconds = attempts.reduce((sum, attempt) => sum + attempt.durationSeconds, 0);
  const iconColor = colors.onSurfaceVariant;

  const handleRevealToggle = (value: boolean) => {
    if (value) setDialog('reveal'); // confirm before revealing
    else setSolutionsUnlocked(false);
  };

  const renderProfile = () => {
    if (error) return <ErrorState message={error} onRetry={() => setReloadCount((count) => count + 1)} />;
    if (!user) return <LoadingState label="Loading profile..." />;
    return (
      <Card.Content style={styles.profile}>
        <View style={styles.profileHeader}>
          <Avatar.Image size={64} source={{ uri: user.image }} />
          <View style={styles.flex}>
            <Text variant="titleLarge">{`${user.firstName} ${user.lastName}`}</Text>
            <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
              Demo candidate · GET /users/{DEMO_USER_ID}
            </Text>
          </View>
        </View>
        <Divider />
        <InfoRow icon={<Mail size={18} color={iconColor} />} text={user.email} />
        {user.phone ? <InfoRow icon={<Phone size={18} color={iconColor} />} text={user.phone} /> : null}
        {user.company ? (
          <InfoRow
            icon={<Building2 size={18} color={iconColor} />}
            text={`${user.company.title} · ${user.company.department}, ${user.company.name}`}
          />
        ) : null}
        {user.address ? (
          <InfoRow icon={<MapPin size={18} color={iconColor} />} text={`${user.address.city}, ${user.address.country}`} />
        ) : null}
      </Card.Content>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card mode="elevated" style={styles.profileCard}>
        {renderProfile()}
      </Card>

      <Card mode="outlined">
        <Card.Title title="Practice stats" />
        <Card.Content style={styles.stats}>
          <Text variant="bodyMedium">{`Attempts: ${attempts.length}`}</Text>
          <Text variant="bodyMedium">{`Time practised: ${formatSeconds(totalSeconds)}`}</Text>
          {attempts.slice(0, 5).map((attempt) => (
            <Text key={attempt.finishedAt} variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
              {`${ALL_EXERCISES.find((exercise) => exercise.id === attempt.exerciseId)?.title ?? attempt.exerciseId} · ${formatSeconds(attempt.durationSeconds)} · ${attempt.requirementsMet}/${attempt.requirementsTotal}`}
            </Text>
          ))}
        </Card.Content>
        <Card.Actions>
          <Button onPress={() => setDialog('clear')} disabled={attempts.length === 0}>
            Clear history
          </Button>
        </Card.Actions>
      </Card>

      <Card mode="outlined">
        <Card.Content style={styles.settingRow}>
          <View style={styles.flex}>
            <Text variant="titleMedium">Reveal solutions</Text>
            <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
              Shows the reference app on the dashboard and a solution link in each brief.
            </Text>
          </View>
          <Switch accessibilityLabel="Reveal solutions" value={solutionsUnlocked} onValueChange={handleRevealToggle} />
        </Card.Content>
      </Card>

      <Portal>
        <Dialog visible={dialog === 'reveal'} onDismiss={() => setDialog(null)}>
          <Dialog.Title>Reveal solutions?</Dialog.Title>
          <Dialog.Content>
            <Text>Looking at a solution before you try is the fastest way to learn nothing. Attempted the task already?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDialog(null)}>Not yet</Button>
            <Button
              onPress={() => {
                setSolutionsUnlocked(true);
                setDialog(null);
              }}
            >
              Reveal
            </Button>
          </Dialog.Actions>
        </Dialog>
        <Dialog visible={dialog === 'clear'} onDismiss={() => setDialog(null)}>
          <Dialog.Title>Clear practice history?</Dialog.Title>
          <Dialog.Actions>
            <Button onPress={() => setDialog(null)}>Cancel</Button>
            <Button
              onPress={() => {
                clearHistory();
                setDialog(null);
              }}
            >
              Clear
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, gap: spacing.lg },
  profileCard: { minHeight: 200 },
  profile: { gap: spacing.md },
  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  stats: { gap: spacing.xs },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
});
