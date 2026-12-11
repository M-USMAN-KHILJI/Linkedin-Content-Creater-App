import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import AuthDivider from '../../../components/AuthDivider/Index';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const backgroundImage = require('../../../assets/background image.png');
const logoImage = require('../../../assets/logo.png');

const SignUpScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);

  const handleLinkedInSignUp = () => {
    // TODO: Connect LinkedIn OAuth flow
  };

  const handleCreateAccount = () => {
    // TODO: Connect create account flow
  };

  const handleSignIn = () => {
    navigation?.navigate?.('Login');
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
            <View style={styles.headerContainer}>
              <Image
                source={logoImage}
                style={styles.logo}
                resizeMode="contain"
              />
              <Text style={styles.title}>Create Your Account</Text>
              <Text style={styles.subtitle}>Get started with your details</Text>
            </View>

            <CustomButton
              title="Continue with LinkedIn"
              onPress={handleLinkedInSignUp}
              leftIcon={
                <View style={styles.linkedinBadge}>
                  <Text style={styles.linkedinBadgeText}>in</Text>
                </View>
              }
            />

            <AuthDivider label="OR" />

            <CustomInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Full name"
              autoCapitalize="words"
              leftIcon={<User size={wp(5)} color={COLORS.textPrimary} />}
            />

            <CustomInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email address"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Mail size={wp(5)} color={COLORS.textPrimary} />}
            />

            <CustomInput
              value={password}
              onChangeText={setPassword}
              placeholder="Create password"
              secureTextEntry={!isPasswordVisible}
              autoCapitalize="none"
              leftIcon={<Lock size={wp(5)} color={COLORS.textPrimary} />}
              rightIcon={
                isPasswordVisible ? (
                  <Eye size={wp(5)} color={COLORS.textPrimary} />
                ) : (
                  <EyeOff size={wp(5)} color={COLORS.textPrimary} />
                )
              }
              onRightIconPress={() => setIsPasswordVisible(prev => !prev)}
            />

            <CustomInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm password"
              secureTextEntry={!isConfirmVisible}
              autoCapitalize="none"
              leftIcon={<Lock size={wp(5)} color={COLORS.textPrimary} />}
              rightIcon={
                isConfirmVisible ? (
                  <Eye size={wp(5)} color={COLORS.textPrimary} />
                ) : (
                  <EyeOff size={wp(5)} color={COLORS.textPrimary} />
                )
              }
              onRightIconPress={() => setIsConfirmVisible(prev => !prev)}
            />

            <CustomButton
              title="Create Account"
              onPress={handleCreateAccount}
              style={styles.createAccountButton}
            />

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity activeOpacity={0.7} onPress={handleSignIn}>
                <Text style={styles.signInText}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default SignUpScreen;
