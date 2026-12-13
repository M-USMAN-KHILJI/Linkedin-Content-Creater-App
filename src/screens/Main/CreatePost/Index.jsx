import React, { useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { BookmarkCheck, RotateCcw, Sparkles } from 'lucide-react-native';

import CustomButton from '../../../components/CustomButton/Index';
import GenerationProgressCard from '../../../components/post/GenerationProgressCard/Index';
import PostPreviewCard from '../../../components/post/PostPreviewCard/Index';
import PromptCheckbox from '../../../components/post/PromptCheckbox/Index';
import { COLORS, wp } from '../../../constants/Display';
import { POST_STATUS } from '../../../services/content/mockDashboardData';
import {
  addGeneratedPost,
  clearSavedPrompt,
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

  const [prompt, setPrompt] = useState(
    savePromptEnabled ? savedPrompt : '',
  );
  const [savePrompt, setSavePrompt] = useState(savePromptEnabled);
  const [promptError, setPromptError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [generatedPost, setGeneratedPost] = useState(null);

  const timersRef = useRef([]);

  useEffect(() => {
    if (savePromptEnabled && savedPrompt) {
      setPrompt(savedPrompt);
      setSavePrompt(true);
    }
  }, [savePromptEnabled, savedPrompt]);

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
    }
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

    Keyboard.dismiss();
    setPromptError('');
    setGeneratedPost(null);
    setIsGenerating(true);
    setStageIndex(0);

    dispatch(setSavedPromptConfig({ prompt: trimmed, save: savePrompt }));

    timersRef.current.forEach(t => clearTimeout(t));
    timersRef.current = [];

    const t1 = setTimeout(() => setStageIndex(1), 700);
    const t2 = setTimeout(() => setStageIndex(2), 1400);
    const t3 = setTimeout(() => {
      const idSuffix = Date.now();
      const newPost = {
        postId: `post_${idSuffix}`,
        jobId: `job_${idSuffix}`,
        topic: trimmed,
        postText: `${trimmed}\n\nKey takeaways from recent industry research:\n• Teams adopting structured AI workflows see faster iteration without sacrificing quality.\n• Human review remains essential for brand voice, accuracy, and trust.\n\nWhat has been your experience? Share your thoughts below.`,
        hashtags: [
          '#LinkedInAI',
          '#ThoughtLeadership',
          '#IndustryInsights',
          '#Productivity',
        ],
        imageUrl: `https://picsum.photos/seed/${idSuffix}/800/500`,
        sources: [
          {
            title: 'AI Workflow Adoption & Governance Report',
            url: 'https://www.linkedin.com',
          },
          {
            title: 'Enterprise Content Strategy Benchmarks',
            url: 'https://openai.com',
          },
        ],
        version: 1,
        sourcesCount: 2,
        status: POST_STATUS.PENDING_APPROVAL,
        updatedAt: 'Just now',
      };

      dispatch(addGeneratedPost(newPost));
      setGeneratedPost(newPost);
      setIsGenerating(false);

      if (!savePrompt) {
        setPrompt('');
      }
    }, 2100);

    timersRef.current.push(t1, t2, t3);
  };

  const handleAcceptPost = post => {
    dispatch(
      updatePostStatus({ postId: post.postId, status: POST_STATUS.PUBLISHED }),
    );
    setGeneratedPost(prev =>
      prev ? { ...prev, status: POST_STATUS.PUBLISHED } : prev,
    );
  };

  const handleRejectPost = post => {
    dispatch(
      updatePostStatus({ postId: post.postId, status: POST_STATUS.REJECTED }),
    );
    setGeneratedPost(prev =>
      prev ? { ...prev, status: POST_STATUS.REJECTED } : prev,
    );
  };

  const handleReset = () => {
    setGeneratedPost(null);
    setPromptError('');
    if (!savePrompt) {
      setPrompt('');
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
              <Text style={styles.badgeText}>AI CONTENT CREATOR</Text>
            </View>
            <Text style={styles.title}>Create LinkedIn Post</Text>
            <Text style={styles.subtitle}>
              Describe your topic or field. AI will research sources, draft your
              post with hashtags, and generate a matching image.
            </Text>
          </View>

          <View style={styles.formCard}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Topic / Prompt</Text>
              {savePromptEnabled && savedPrompt ? (
                <View style={styles.savedPill}>
                  <BookmarkCheck size={wp(3.4)} color={COLORS.primaryDark} />
                  <Text style={styles.savedPillText}>Saved Prompt</Text>
                </View>
              ) : null}
            </View>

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
              editable={!isGenerating}
              style={[
                styles.promptInput,
                promptError ? styles.promptInputError : null,
              ]}
            />
            {promptError ? (
              <Text style={styles.errorText}>{promptError}</Text>
            ) : null}

            <PromptCheckbox
              checked={savePrompt}
              onToggle={handleToggleSavePrompt}
              label="Save prompt for future posts"
              hint={
                savePrompt
                  ? 'Your prompt is saved and will be reused automatically.'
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

          {isGenerating ? (
            <GenerationProgressCard currentStageIndex={stageIndex} />
          ) : null}

          {generatedPost ? (
            <View style={styles.previewSection}>
              <View style={styles.previewHeader}>
                <Text style={styles.previewTitle}>Generated Post Preview</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={handleReset}
                  style={styles.resetBtn}
                >
                  <RotateCcw size={wp(3.8)} color={COLORS.primary} />
                  <Text style={styles.resetText}>New</Text>
                </TouchableOpacity>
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
    </SafeAreaView>
  );
};

export default CreatePostScreen;
