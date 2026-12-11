import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Lock, Mail } from 'lucide-react-native';

import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const backgroundImage = require('../../../assets/background image.png');

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const handleSendResetLink = () => {
    // TODO: Connect password reset API
  };

  const handleBackToLogin = () => {
    navigation?.goBack?.();
  };

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleBackToLogin}
              style={styles.backButton}
            >
              <ArrowLeft size={wp(6)} color={COLORS.textPrimary} />
            </TouchableOpacity>

            <View style={styles.contentContainer}>
              <View style={styles.iconCircle}>
                <Lock size={wp(11)} color={COLORS.primary} />
              </View>

              <Text style={styles.title}>Forgot Password?</Text>
              <Text style={styles.subtitle}>
                Enter your email address and we&apos;ll send you a link to reset
                your password.
              </Text>

              <CustomInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email address"
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon={<Mail size={wp(5)} color={COLORS.textPrimary} />}
              />

              <CustomButton
                title="Send Reset Link"
                onPress={handleSendResetLink}
                style={styles.sendButton}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleBackToLogin}
                style={styles.backToLoginBtn}
              >
                <Text style={styles.backToLoginText}>Back to Login</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default ForgotPasswordScreen;
