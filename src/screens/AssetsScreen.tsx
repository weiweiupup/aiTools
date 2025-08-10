import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome';

interface Asset {
  id: string;
  title: string;
  originalImage: string;
  type: '3d' | 'image';
  createdAt: string;
  gradient: string[];
}

const AssetsScreen: React.FC = () => {
  const [credits, setCredits] = useState(1250);
  const [redeemCode, setRedeemCode] = useState('');
  const [activeTab, setActiveTab] = useState<'3d' | 'image'>('3d');

  const mockAssets: Asset[] = [
    {
      id: '1',
      title: '赛博朋克建筑',
      originalImage: '城市夜景.jpg',
      type: '3d',
      createdAt: '2024-01-15 14:30',
      gradient: ['#3B82F6', '#A855F7'],
    },
    {
      id: '2',
      title: '二次元人物',
      originalImage: '动漫角色.png',
      type: '3d',
      createdAt: '2024-01-14 16:45',
      gradient: ['#EC4899', '#EF4444'],
    },
    {
      id: '3',
      title: '抽象艺术品',
      originalImage: '抽象画作.jpg',
      type: '3d',
      createdAt: '2024-01-13 10:20',
      gradient: ['#10B981', '#14B8A6'],
    },
    {
      id: '4',
      title: '二次元风格转换',
      originalImage: '人物照片.jpg',
      type: 'image',
      createdAt: '2024-01-15 12:15',
      gradient: ['#A855F7', '#EC4899'],
    },
    {
      id: '5',
      title: '水彩画风格',
      originalImage: '风景照.png',
      type: 'image',
      createdAt: '2024-01-14 09:30',
      gradient: ['#3B82F6', '#06B6D4'],
    },
  ];

  const handleRedeem = () => {
    if (!redeemCode.trim()) {
      Alert.alert('提示', '请输入兑换码');
      return;
    }
    Alert.alert('兑换成功', `成功兑换 500 积分！\n当前积分：${credits + 500}`);
    setCredits(prev => prev + 500);
    setRedeemCode('');
  };

  const handleAssetAction = (action: 'preview' | 'download' | 'share', assetId: string) => {
    const asset = mockAssets.find(a => a.id === assetId);
    switch (action) {
      case 'preview':
        Alert.alert('预览', `正在预览 ${asset?.title}`);
        break;
      case 'download':
        Alert.alert('下载', `正在下载 ${asset?.title}`);
        break;
      case 'share':
        Alert.alert('分享', `正在分享 ${asset?.title}`);
        break;
    }
  };

  const filteredAssets = mockAssets.filter(asset => asset.type === activeTab);

  const renderAssetCard = (asset: Asset) => (
    <View key={asset.id} style={styles.assetCard}>
      <View style={styles.assetContent}>
        <View
          style={[
            styles.assetThumbnail,
            {backgroundColor: asset.gradient[0]},
          ]}>
          <Icon
            name={asset.type === '3d' ? 'cube' : 'image'}
            size={20}
            color="white"
          />
        </View>
        <View style={styles.assetInfo}>
          <Text style={styles.assetTitle}>{asset.title}</Text>
          <Text style={styles.assetOriginal}>原图: {asset.originalImage}</Text>
          <View style={styles.assetMeta}>
            <Icon name="calendar" size={10} color="#9CA3AF" />
            <Text style={styles.assetTime}>{asset.createdAt}</Text>
          </View>
          <View style={styles.assetActions}>
            <TouchableOpacity
              style={[styles.actionButton, styles.previewButton]}
              onPress={() => handleAssetAction('preview', asset.id)}>
              <Icon name="eye" size={10} color="white" />
              <Text style={styles.actionButtonText}>
                {asset.type === '3d' ? '预览' : '查看'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.downloadButton]}
              onPress={() => handleAssetAction('download', asset.id)}>
              <Icon name="download" size={10} color="white" />
              <Text style={styles.actionButtonText}>下载</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.shareButton]}
              onPress={() => handleAssetAction('share', asset.id)}>
              <Icon name="share" size={10} color="white" />
              <Text style={styles.actionButtonText}>分享</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Icon name="folder-open" size={32} color="#9CA3AF" />
      <Text style={styles.emptyStateText}>暂无资产</Text>
      <Text style={styles.emptyStateSubtext}>去创建您的第一个作品吧！</Text>
      <TouchableOpacity style={styles.createButton}>
        <Text style={styles.createButtonText}>开始创作</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>我的资产</Text>
          <Text style={styles.subtitle}>管理您的创作和积分</Text>
        </View>

        <View style={styles.creditsCard}>
          <View style={styles.creditsContent}>
            <View style={styles.creditsInfo}>
              <Text style={styles.creditsLabel}>剩余积分</Text>
              <Text style={styles.creditsAmount}>{credits.toLocaleString()}</Text>
            </View>
            <View style={styles.creditsIcon}>
              <Icon name="coins" size={20} color="white" />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>积分兑换</Text>
          <View style={styles.redeemContainer}>
            <TextInput
              style={styles.redeemInput}
              placeholder="请输入兑换码"
              value={redeemCode}
              onChangeText={setRedeemCode}
            />
            <TouchableOpacity style={styles.redeemButton} onPress={handleRedeem}>
              <Text style={styles.redeemButtonText}>兑换</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.redeemTip}>
            <Icon name="info-circle" size={12} color="#6B7280" />
            <Text style={styles.redeemTipText}>
              兑换码有效期为30天，请及时使用
            </Text>
          </View>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === '3d' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('3d')}>
            <Icon
              name="cube"
              size={14}
              color={activeTab === '3d' ? '#3B82F6' : '#6B7280'}
            />
            <Text
              style={[
                styles.tabButtonText,
                activeTab === '3d' && styles.tabButtonTextActive,
              ]}>
              3D模型
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'image' && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab('image')}>
            <Icon
              name="image"
              size={14}
              color={activeTab === 'image' ? '#3B82F6' : '#6B7280'}
            />
            <Text
              style={[
                styles.tabButtonText,
                activeTab === 'image' && styles.tabButtonTextActive,
              ]}>
              图片
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.assetsContainer}>
          {filteredAssets.length > 0
            ? filteredAssets.map(renderAssetCard)
            : renderEmptyState()}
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
  creditsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
  },
  creditsContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  creditsInfo: {
    flex: 1,
  },
  creditsLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  creditsAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  creditsIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 12,
    borderRadius: 50,
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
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
  redeemContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  redeemInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    fontSize: 14,
  },
  redeemButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  redeemButtonText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 14,
  },
  redeemTip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  redeemTipText: {
    fontSize: 12,
    color: '#6B7280',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E5E7EB',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 6,
    gap: 8,
  },
  tabButtonActive: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabButtonTextActive: {
    color: '#3B82F6',
  },
  assetsContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  assetCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  assetContent: {
    flexDirection: 'row',
    gap: 16,
  },
  assetThumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  assetInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  assetTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  assetOriginal: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  assetMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  assetTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  assetActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    gap: 4,
  },
  previewButton: {
    backgroundColor: '#3B82F6',
  },
  downloadButton: {
    backgroundColor: '#10B981',
  },
  shareButton: {
    backgroundColor: '#A855F7',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 16,
  },
  createButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 8,
  },
  createButtonText: {
    color: 'white',
    fontWeight: '500',
  },
});

export default AssetsScreen;