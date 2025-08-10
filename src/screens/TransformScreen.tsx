import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

interface Style {
  id: string;
  name: string;
  emoji: string;
  selected: boolean;
}

interface AspectRatio {
  id: string;
  label: string;
  selected: boolean;
}

const TransformScreen: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const [styleOptions, setStyleOptions] = useState<Style[]>([
    {id: '1', name: '二次元', emoji: '🎨', selected: true},
    {id: '2', name: '赛博朋克', emoji: '🤖', selected: false},
    {id: '3', name: '水彩画', emoji: '🎭', selected: false},
    {id: '4', name: '油画', emoji: '🖼️', selected: false},
    {id: '5', name: '素描', emoji: '✏️', selected: false},
    {id: '6', name: '梦幻', emoji: '✨', selected: false},
  ]);

  const [aspectRatios, setAspectRatios] = useState<AspectRatio[]>([
    {id: '1', label: '1:1', selected: true},
    {id: '2', label: '16:9', selected: false},
    {id: '3', label: '9:16', selected: false},
    {id: '4', label: '4:3', selected: false},
  ]);

  const handleImageUpload = () => {
    Alert.alert('选择图片', '请选择上传方式', [
      {text: '拍照', onPress: () => console.log('Camera selected')},
      {text: '相册', onPress: () => console.log('Gallery selected')},
      {text: '取消', style: 'cancel'},
    ]);
  };

  const handleStyleSelect = (styleId: string) => {
    setStyleOptions(styleOptions =>
      styleOptions.map(style =>
        style.id === styleId
          ? {...style, selected: true}
          : {...style, selected: false},
      ),
    );
  };

  const handleAspectRatioSelect = (ratioId: string) => {
    setAspectRatios(ratios =>
      ratios.map(ratio =>
        ratio.id === ratioId
          ? {...ratio, selected: true}
          : {...ratio, selected: false},
      ),
    );
  };

  const handleGenerate = (type: 'image' | '3d') => {
    setIsGenerating(true);
    setProgress(0);

    // 模拟生成进度
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setGeneratedResult(type);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const renderStyleOption = (style: Style) => (
    <TouchableOpacity
      key={style.id}
      style={[
        styles.styleOption,
        style.selected && styles.styleOptionSelected,
      ]}
      onPress={() => handleStyleSelect(style.id)}>
      <Text style={[styles.styleEmoji]}>{style.emoji}</Text>
      <Text
        style={[
          styles.styleOptionText,
          style.selected && styles.styleOptionTextSelected,
        ]}>
        {style.name}
      </Text>
    </TouchableOpacity>
  );

  const renderAspectRatio = (ratio: AspectRatio) => (
    <TouchableOpacity
      key={ratio.id}
      style={[
        styles.aspectRatioButton,
        ratio.selected && styles.aspectRatioButtonSelected,
      ]}
      onPress={() => handleAspectRatioSelect(ratio.id)}>
      <Text
        style={[
          styles.aspectRatioButtonText,
          ratio.selected && styles.aspectRatioButtonTextSelected,
        ]}>
        {ratio.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>AI图片转换</Text>
          <Text style={styles.subtitle}>上传图片，选择风格，一键生成</Text>
        </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>上传图片</Text>
        <TouchableOpacity
          style={styles.uploadArea}
          onPress={handleImageUpload}>
          <Text style={styles.uploadIcon}>☁️</Text>
          <Text style={styles.uploadText}>点击上传或拖拽图片到此处</Text>
          <Text style={styles.uploadSubtext}>
            支持 JPG、PNG、WEBP 格式，最大 10MB
          </Text>
          <View style={styles.uploadButton}>
            <Text style={styles.uploadButtonText}>选择图片</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>选择风格</Text>
        <View style={styles.stylesGrid}>
          {styleOptions.map(renderStyleOption)}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>图片比例</Text>
        <View style={styles.aspectRatiosContainer}>
          {aspectRatios.map(renderAspectRatio)}
        </View>
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.generateButton]}
          onPress={() => handleGenerate('image')}>
          <Text style={styles.buttonEmoji}>✨</Text>
          <Text style={[styles.actionButtonText, {marginLeft: 8}]}>生成图片</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.renderButton]}
          onPress={() => handleGenerate('3d')}>
          <Text style={styles.buttonEmoji}>🎲</Text>
          <Text style={[styles.actionButtonText, {marginLeft: 8}]}>3D渲染</Text>
        </TouchableOpacity>
      </View>

      {isGenerating && (
        <View style={styles.section}>
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>正在生成中...</Text>
              <Text style={styles.progressPercent}>{progress}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {width: `${progress}%`},
                ]}
              />
            </View>
            <Text style={styles.progressSubtext}>预计还需要 {Math.ceil((100 - progress) / 10 * 3)} 秒</Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>生成结果</Text>
        {generatedResult ? (
          <View style={styles.resultContainer}>
            <View style={styles.resultImagePlaceholder}>
              <Text style={styles.resultPlaceholderEmoji}>
                {generatedResult === '3d' ? '🎲' : '🎨'}
              </Text>
            </View>
            <View style={styles.resultActions}>
              <View style={styles.resultInfo}>
                <Text style={styles.resultTitle}>
                  {generatedResult === '3d' ? '3D模型' : '二次元风格转换'}
                </Text>
                <Text style={styles.resultTime}>
                  生成时间: {new Date().toLocaleString()}
                </Text>
              </View>
              <View style={styles.resultButtons}>
                <TouchableOpacity style={styles.resultButton}>
                  <Text style={styles.resultButtonEmoji}>⬇️</Text>
                  <Text style={[styles.resultButtonText, {marginLeft: 4}]}>下载</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.resultButton, styles.shareButton]}>
                  <Text style={styles.resultButtonEmoji}>📤</Text>
                  <Text style={[styles.resultButtonText, {marginLeft: 4}]}>分享</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.emptyResult}>
            <Text style={styles.emptyResultEmoji}>🖼️</Text>
            <Text style={styles.emptyResultText}>
              生成的图片或3D模型将在这里显示
            </Text>
            <Text style={styles.emptyResultSubtext}>
              请先上传图片并选择风格
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 32,
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  uploadIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  uploadText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 8,
  },
  uploadSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 12,
  },
  uploadButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 8,
  },
  uploadButtonText: {
    color: 'white',
    fontWeight: '500',
  },
  stylesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  styleOption: {
    width: '30%',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 6,
    marginBottom: 12,
  },
  styleOptionSelected: {
    borderColor: '#3B82F6',
    backgroundColor: '#EFF6FF',
  },
  styleOptionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginTop: 8,
  },
  styleOptionTextSelected: {
    color: '#3B82F6',
  },
  styleEmoji: {
    fontSize: 20,
    marginBottom: 8,
  },
  buttonEmoji: {
    fontSize: 16,
    color: 'white',
  },
  resultPlaceholderEmoji: {
    fontSize: 32,
    color: 'white',
  },
  resultButtonEmoji: {
    fontSize: 12,
    color: 'white',
  },
  emptyResultEmoji: {
    fontSize: 32,
    color: '#9CA3AF',
  },
  aspectRatiosContainer: {
    flexDirection: 'row',
    marginHorizontal: -6,
  },
  aspectRatioButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
    marginHorizontal: 6,
  },
  aspectRatioButtonSelected: {
    backgroundColor: '#3B82F6',
  },
  aspectRatioButtonText: {
    fontWeight: '500',
    color: '#374151',
  },
  aspectRatioButtonTextSelected: {
    color: 'white',
  },
  buttonsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  generateButton: {
    backgroundColor: '#A855F7',
  },
  renderButton: {
    backgroundColor: '#06B6D4',
  },
  actionButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  progressContainer: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  progressPercent: {
    fontSize: 14,
    color: '#6B7280',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#3B82F6',
    borderRadius: 4,
  },
  progressSubtext: {
    fontSize: 12,
    color: '#6B7280',
  },
  emptyResult: {
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 32,
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  emptyResultText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyResultSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  resultContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 16,
  },
  resultImagePlaceholder: {
    aspectRatio: 1,
    backgroundColor: '#A855F7',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultInfo: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  resultTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  resultButtons: {
    flexDirection: 'row',
  },
  resultButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  shareButton: {
    backgroundColor: '#10B981',
  },
  resultButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
});

export default TransformScreen;