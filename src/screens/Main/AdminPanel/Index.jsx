import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LogOut, Trash2 } from 'lucide-react-native';

import AppModal from '../../../components/common/AppModal/Index';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import CustomButton from '../../../components/CustomButton/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useToast } from '../../../context/ToastContext';
import {
  checkApiKey,
  listApiKeys,
  removeApiKey,
  saveApiKey,
  setAdminToken,
} from '../../../services/admin/adminApi';
import { getApiErrorMessage } from '../../../services/api/client';
import ApiKeyCard from './ApiKeyCard';
import styles from './Style';

const PROVIDERS = {
  gemini: { title: 'Gemini', purpose: 'Writes and checks the posts' },
  tavily: { title: 'Tavily', purpose: 'Searches the web for sources' },
  pollinations: { title: 'Pollinations', purpose: 'Makes the post images' },
};

const AdminPanelScreen = ({ navigation }) => {
  const { showToast } = useToast();
  const [keys, setKeys] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [toRemove, setToRemove] = useState(null);

  const leave = useCallback(() => {
    setAdminToken(null);
    navigation.replace('Login');
  }, [navigation]);

  /** Returns the message to show, and goes back to sign-in when the session has ended. */
  const explain = useCallback(
    error => {
      const message = getApiErrorMessage(error);
      if (error?.response?.status === 401) {
        showToast(message, 'error');
        leave();
      }
      return message;
    },
    [leave, showToast],
  );

  const load = useCallback(async () => {
    setLoadError('');
    try {
      setKeys(await listApiKeys());
    } catch (error) {
      setLoadError(explain(error));
    }
  }, [explain]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (provider, value) => {
    try {
      const { message } = await saveApiKey(provider, value);
      await load();
      return { ok: true, message: `Saved. ${message}` };
    } catch (error) {
      return { ok: false, message: explain(error) };
    }
  };

  const handleCheck = async provider => {
    try {
      const { status, message } = await checkApiKey(provider);
      return { ok: status === 'working', message };
    } catch (error) {
      return { ok: false, message: explain(error) };
    }
  };

  const handleRemove = async () => {
    const { provider } = toRemove;
    setToRemove(null);
    try {
      await removeApiKey(provider);
      showToast('Key removed', 'success');
      await load();
    } catch (error) {
      showToast(explain(error), 'error');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerRow}>
            <AppText style={styles.title}>Admin Panel</AppText>
            <AppTouchable
              onPress={leave}
              style={styles.signOut}
              accessibilityRole="button"
            >
              <LogOut size={wp(4.5)} color={COLORS.error} />
              <AppText style={styles.removeText}>Sign Out</AppText>
            </AppTouchable>
          </View>
          <AppText style={styles.subtitle}>
            A new key is tested first, then used from the next post. If the test
            fails, the old key stays in use.
          </AppText>

          {loadError ? (
            <View style={styles.card}>
              <AppText style={styles.errorText}>{loadError}</AppText>
              <CustomButton title="Try Again" onPress={load} />
            </View>
          ) : null}
          {!keys && !loadError ? (
            <ActivityIndicator color={COLORS.primary} size="large" />
          ) : null}

          {(keys || []).map(keyInfo => (
            <ApiKeyCard
              key={keyInfo.provider}
              {...PROVIDERS[keyInfo.provider]}
              keyInfo={keyInfo}
              onSave={value => handleSave(keyInfo.provider, value)}
              onCheck={() => handleCheck(keyInfo.provider)}
              onRemove={() => setToRemove(keyInfo)}
            />
          ))}
        </ScrollView>
      </KeyboardAvoidingView>

      <AppModal
        visible={!!toRemove}
        onClose={() => setToRemove(null)}
        variant="center"
        iconBg={COLORS.errorLight}
        icon={<Trash2 size={wp(7)} color={COLORS.error} />}
        title="Remove this key?"
        message={
          toRemove?.hasBackup
            ? "The app will go back to the server's own key."
            : 'There is no other key, so new posts will fail until you add one.'
        }
        actions={[
          { label: 'Remove', onPress: handleRemove, style: 'destructive' },
          { label: 'Cancel', onPress: () => setToRemove(null), style: 'cancel' },
        ]}
      />
    </SafeAreaView>
  );
};

export default AdminPanelScreen;
