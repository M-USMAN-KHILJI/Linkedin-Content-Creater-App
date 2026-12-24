import React, { useState } from 'react';
import { Keyboard, View } from 'react-native';
import { KeyRound } from 'lucide-react-native';

import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import PasswordInput from '../../../components/common/PasswordInput/Index';
import CustomButton from '../../../components/CustomButton/Index';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const describeKey = ({ source, ending }) => {
  if (source === 'panel') return `Using the key added here, ending in ${ending}`;
  if (source === 'env') return `Using the server's own key, ending in ${ending}`;
  return 'No key added yet';
};

const ApiKeyCard = ({ title, purpose, keyInfo, onSave, onCheck, onRemove }) => {
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(null);
  const [result, setResult] = useState(null);

  // `action` resolves to { ok, message }.
  const run = async (name, action) => {
    Keyboard.dismiss();
    setBusy(name);
    setResult(null);
    const outcome = await action();
    setResult(outcome);
    setBusy(null);
    return outcome;
  };

  const handleSave = async () => {
    if (!value.trim()) {
      setResult({ ok: false, message: 'Paste the new key first.' });
      return;
    }
    const outcome = await run('save', () => onSave(value.trim()));
    if (outcome.ok) setValue('');
  };

  return (
    <View style={styles.card}>
      <AppText style={styles.cardTitle}>{title}</AppText>
      <AppText style={styles.cardPurpose}>{purpose}</AppText>
      <AppText style={styles.cardKey}>{describeKey(keyInfo)}</AppText>

      <PasswordInput
        value={value}
        onChangeText={setValue}
        placeholder={`New ${title} API key`}
        leftIcon={<KeyRound size={wp(5)} color={COLORS.textPrimary} />}
        autoCorrect={false}
        autoComplete="off"
        importantForAutofill="no"
        textContentType="none"
        editable={!busy}
      />

      {result ? (
        <AppText style={result.ok ? styles.successText : styles.errorText}>
          {result.message}
        </AppText>
      ) : null}

      <CustomButton
        title="Test & Save"
        onPress={handleSave}
        loading={busy === 'save'}
        disabled={!!busy}
      />

      <View style={styles.linksRow}>
        {keyInfo.source !== 'none' ? (
          <AppTouchable
            onPress={() => run('check', onCheck)}
            disabled={!!busy}
            accessibilityRole="button"
          >
            <AppText style={styles.linkText}>
              {busy === 'check' ? 'Checking...' : 'Check current key'}
            </AppText>
          </AppTouchable>
        ) : null}
        {keyInfo.source === 'panel' ? (
          <AppTouchable
            onPress={onRemove}
            disabled={!!busy}
            accessibilityRole="button"
          >
            <AppText style={styles.removeText}>Remove key</AppText>
          </AppTouchable>
        ) : null}
      </View>
    </View>
  );
};

export default ApiKeyCard;
