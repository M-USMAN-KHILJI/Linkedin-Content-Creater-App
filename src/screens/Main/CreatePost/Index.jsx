import React, { useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  TextInput,
  View,
} from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { BookmarkCheck, Pencil, Sparkles } from 'lucide-react-native';

import ConnectLinkedInModal from '../../../components/post/ConnectLinkedInModal/Index';
import CustomButton from '../../../components/CustomButton/Index';
import GenerationProgressCard from '../../../components/post/GenerationProgressCard/Index';
import PostPreviewCard from '../../../components/post/PostPreviewCard/Index';
import PromptCheckbox from '../../../components/post/PromptCheckbox/Index';
import { COLORS, wp } from '../../../constants/Display';
import { getApiErrorMessage } from '../../../services/api/client';
import { getLinkedInAuthUrl } from '../../../services/linkedin/linkedinAuthApi';
import {
  generatePost,
  listPosts,
  updatePostStatus as updatePostStatusApi,
} from '../../../services/content/postsApi';
import { POST_STATUS } from '../../../services/content/mockDashboardData';
import {
  addGeneratedPost,
  clearSavedPrompt,
  replacePost,
  setSavedPromptConfig,
  updatePostStatus,
} from '../../../store/slices/contentSlice';
import styles from './Style';

const CreatePostScreen = () => {
  const dispatch = useDispatch();
  const savedPrompt = useSelector(state => state.content.savedPrompt);
  const savePromptEnabled = useSelector(
    state => state.content.savePromptEnabled,
  );
  const linkedInAccount = useSelector(state => state.linkedin);
  const linkedInConnected = linkedInAccount.connected;

  const [prompt, setPrompt] = useState(
    savePromptEnabled ? savedPrompt : '',
  );
  const [savePrompt, setSavePrompt] = useState(savePromptEnabled);
  const [promptError, setPromptError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [generatedPost, setGeneratedPost] = useState(null);
  const [generationError, setGenerationError] = useState('');
  const [showForm, setShowForm] = useState(true);
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [isLinkedInModalVisible, setIsLinkedInModalVisible] = useState(false);
  const [isConnectingLinkedIn, setIsConnectingLinkedIn] = useState(false);

  const timersRef = useRef([]);

  const isPromptLocked =
    savePrompt && !!savedPrompt && !isEditingPrompt;

  useEffect(() => {
    let cancelled = false;
    listPosts()
      .then(posts => {
        if (cancelled || !Array.isArray(posts)) return;
        const pending = posts.find(
          p => p.status === 'pending' || p.status === 'draft',
        );
        if (pending) {
          setGeneratedPost(pending);
          setShowForm(false);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (savePromptEnabled && savedPrompt) {
      setPrompt(savedPrompt);
      setSavePrompt(true);
      setIsEditingPrompt(false);
    }
  }, [savePromptEnabled, savedPrompt]);

  useEffect(() => {
    let cancelled = false;
    listPosts()
      .then(posts => {
        if (cancelled || !Array.isArray(posts)) return;
        const pending = posts.find(
          p => p.status === 'pending' || p.status === 'draft',
        );
        if (pending) {
          setGeneratedPost(pending);
          setShowForm(false);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(t => clearTimeout(t));
    };
  }, []);

  const handleToggleSavePrompt = () => {
    const nextValue = !savePrompt;
    setSavePrompt(nextValue);
    if (!nextValue) {
      dispatch(clearSavedPrompt());
      setIsEditingPrompt(false);
    }
  };

  const handleEditSavedPrompt = () => {
    setIsEditingPrompt(true);
  };

  const handleGeneratePost = () => {
    const trimmed = prompt.trim();
    if (!trimmed) {
      setPromptError('Please enter a topic or prompt for the AI to research.');
      return;
    }
    if (trimmed.length < 5) {
      setPromptError('Please provide a slightly more detailed prompt.');
      return;
    }

    setPromptError('');
    setGenerationError('');

    if (!linkedInConnected) {
      Keyboard.dismiss();
      setIsLinkedInModalVisible(true);
      return;
    }

    startGeneration(trimmed);
  };

  const handleConnectLinkedIn = async () => {
    setIsConnectingLinkedIn(true);
    try {
      const { authorization_url } = await getLinkedInAuthUrl();
      await Linking.openURL(authorization_url);
      setIsLinkedInModalVisible(false);
    } catch (error) {
      setGenerationError(getApiErrorMessage(error));
    } finally {
      setIsConnectingLinkedIn(false);
    }
  };

  const handleCloseLinkedInModal = () => {
    setIsLinkedInModalVisible(false);
  };

  const startGeneration = async trimmed => {
    Keyboard.dismiss();
    setGeneratedPost(null);
    setGenerationError('');
    setShowForm(false);
    setIsGenerating(true);
    setStageIndex(0);
    setIsEditingPrompt(false);

    dispatch(setSavedPromptConfig({ prompt: trimmed, save: savePrompt }));

    timersRef.current.forEach(t => clearTimeout(t));
    timersRef.current = [];

    // Research -> drafting -> image generation happen in one backend call;
    // these timers just advance the progress UI to reflect roughly where
    // that single request is likely to be, since the stages aren't streamed.
    const t1 = setTimeout(() => setStageIndex(1), 2500);
    const t2 = setTimeout(() => setStageIndex(2), 6000);
    timersRef.current.push(t1, t2);

    try {
      const newPost = await generatePost(trimmed);
      dispatch(addGeneratedPost(newPost));
      setGeneratedPost(newPost);

      if (!savePrompt) {
        setPrompt('');
      }
    } catch (error) {
      setGenerationError(getApiErrorMessage(error));
      setShowForm(true);
    } finally {
      timersRef.current.forEach(t => clearTimeout(t));
      setIsGenerating(false);
    }
  };

  const handleRejectPost = post => {
    dispatch(updatePostStatus({ postId: post.postId, status: POST_STATUS.REJECTED }));
    setGeneratedPost(null);
    setShowForm(true);
    setPromptError('');
    if (!savePrompt) {
      setPrompt('');
    }
    // Persist the decision; the local status update above already reflects
    // it immediately, so a slow/failed request here doesn't block the UI.
    updatePostStatusApi(post.postId, POST_STATUS.REJECTED).catch(() => {});
  };

  const handleAcceptPost = async post => {
    // Publishing is a real network call to LinkedIn, so show a PUBLISHING
    // state and wait for the backend's actual result (PUBLISHED or FAILED)
    // instead of assuming success.
    const publishingPost = { ...post, status: POST_STATUS.PUBLISHING, errorMessage: null };
    setGeneratedPost(publishingPost);
    dispatch(replacePost(publishingPost));

    try {
      const updated = await updatePostStatusApi(post.postId, POST_STATUS.PUBLISHED);
      setGeneratedPost(updated);
      dispatch(replacePost(updated));

      if (updated.status === POST_STATUS.PUBLISHED) {
        setShowForm(true);
        setPromptError('');
        setGeneratedPost(null);
        if (!savePrompt) {
          setPrompt('');
        }
      }
    } catch (error) {
      const failedPost = {
        ...post,
        status: POST_STATUS.FAILED,
        errorMessage: getApiErrorMessage(error),
      };
      setGeneratedPost(failedPost);
      dispatch(replacePost(failedPost));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.badge}>
              <Sparkles size={wp(3.8)} color={COLORS.primary} />
              <AppText style={styles.badgeText}>AI CONTENT CREATOR</AppText>
            </View>
            <AppText style={styles.title}>Create LinkedIn Post</AppText>
            <AppText style={styles.subtitle}>
              Describe your topic or field. AI will research sources, draft your
              post with hashtags, and generate a matching image.
            </AppText>
          </View>

          {generationError ? (
            <View style={styles.formCard}>
              <AppText style={styles.errorText}>{generationError}</AppText>
            </View>
          ) : null}

          {showForm ? (
            <View style={styles.formCard}>
              <View style={styles.labelRow}>
                <AppText style={styles.label}>Topic / Prompt</AppText>
                {savePromptEnabled && savedPrompt ? (
                  <View style={styles.savedPill}>
                    <BookmarkCheck size={wp(3.4)} color={COLORS.primaryDark} />
                    <AppText style={styles.savedPillText}>Saved Prompt</AppText>
                  </View>
                ) : null}
              </View>

              <View style={styles.promptInputWrapper}>
                <TextInput
                  value={prompt}
                  onChangeText={text => {
                    setPrompt(text);
                    if (promptError) {
                      setPromptError('');
                    }
                  }}
                  placeholder="e.g., Write about how AI agents are transforming customer support teams in 2026..."
                  placeholderTextColor={COLORS.placeholder}
                  multiline
                  textAlignVertical="top"
                  editable={!isGenerating && !isPromptLocked}
                  style={[
                    styles.promptInput,
                    isPromptLocked ? styles.promptInputLocked : null,
                    promptError ? styles.promptInputError : null,
                  ]}
                />
                {isPromptLocked ? (
                  <AppTouchable
                    activeOpacity={0.75}
                    onPress={handleEditSavedPrompt}
                    style={styles.editIconBtn}
                    accessibilityRole="button"
                    accessibilityLabel="Edit saved prompt"
                  >
                    <Pencil size={wp(4)} color={COLORS.primary} />
                  </AppTouchable>
                ) : null}
              </View>
              {promptError ? (
                <AppText style={styles.errorText}>{promptError}</AppText>
              ) : null}

              <PromptCheckbox
                checked={savePrompt}
                onToggle={handleToggleSavePrompt}
                label="Save prompt for future posts"
                hint={
                  savePrompt
                    ? 'Your prompt is saved and will be reused automatically. Tap the pencil to edit it.'
                    : 'Leave unchecked to enter a fresh prompt each time.'
                }
              />

              <CustomButton
                title={isGenerating ? 'Generating...' : 'Generate Post'}
                onPress={handleGeneratePost}
                loading={isGenerating}
                disabled={isGenerating}
              />
            </View>
          ) : null}

          {isGenerating ? (
            <GenerationProgressCard currentStageIndex={stageIndex} />
          ) : null}

          {!showForm && !isGenerating && generatedPost ? (
            <View style={styles.previewSection}>
              <View style={styles.previewHeader}>
                <AppText style={styles.previewTitle}>Generated Post Preview</AppText>
              </View>

              <PostPreviewCard
                post={generatedPost}
                onAccept={handleAcceptPost}
                onReject={handleRejectPost}
              />
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>

      <ConnectLinkedInModal
        visible={isLinkedInModalVisible}
        onClose={handleCloseLinkedInModal}
        onConnect={handleConnectLinkedIn}
        connecting={isConnectingLinkedIn}
      />
    </SafeAreaView>
  );
};

export default CreatePostScreen;
