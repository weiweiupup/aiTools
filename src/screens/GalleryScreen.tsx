import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome';

const {width} = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

interface StyleModel {
  id: string;
  name: string;
  description: string;
  likes: string;
  gradient: string[];
  icon: string;
}

const styleModels: StyleModel[] = [
  {
    id: '1',
    name: '二次元风格',
    description: '动漫卡通效果',
    likes: '1.2k',
    gradient: ['#A855F7', '#EC4899'],
    icon: 'image',
  },
  {
    id: '2',
    name: '赛博朋克',
    description: '未来科技风格',
    likes: '856',
    gradient: ['#3B82F6', '#06B6D4'],
    icon: 'robot',
  },
  {
    id: '3',
    name: '水彩画',
    description: '水墨晕染效果',
    likes: '634',
    gradient: ['#10B981', '#059669'],
    icon: 'palette',
  },
  {
    id: '4',
    name: '油画',
    description: '经典艺术风格',
    likes: '923',
    gradient: ['#F59E0B', '#F97316'],
    icon: 'brush',
  },
  {
    id: '5',
    name: '素描',
    description: '黑白线条风格',
    likes: '445',
    gradient: ['#6B7280', '#4B5563'],
    icon: 'pencil',
  },
  {
    id: '6',
    name: '梦幻风格',
    description: '奇幻魔法效果',
    likes: '789',
    gradient: ['#EF4444', '#EC4899'],
    icon: 'magic',
  },
];

const categories = ['全部', '二次元', '赛博朋克', '水彩画', '油画', '素描'];

const GalleryScreen: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const searchInputRef = React.useRef<TextInput>(null);

  const handleSearchFocus = () => {
    console.log('搜索框获得焦点');
    searchInputRef.current?.focus();
  };

  const renderStyleCard = ({item}: {item: StyleModel}) => (
    <TouchableOpacity style={[styles.card, {width: cardWidth}]}>
      <View
        style={[
          styles.cardImage,
          {
            backgroundColor: item.gradient[0],
          },
        ]}>
        <Icon name={item.icon} size={30} color="white" />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
        <View style={styles.cardFooter}>
          <View style={styles.likesContainer}>
            <Icon name="heart" size={10} color="#9CA3AF" />
            <Text style={styles.likesText}>{item.likes}</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.useButton}>使用</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderCategoryButton = (category: string) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryButton,
        selectedCategory === category && styles.categoryButtonActive,
      ]}
      onPress={() => setSelectedCategory(category)}>
      <Text
        style={[
          styles.categoryButtonText,
          selectedCategory === category && styles.categoryButtonTextActive,
        ]}>
        {category}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Icon
              name="search"
              size={16}
              color="#9CA3AF"
              style={styles.searchIcon}
            />
            <TextInput
              ref={searchInputRef}
              style={styles.searchInput}
              placeholder="搜索风格模型..."
              value={searchText}
              onChangeText={setSearchText}
              returnKeyType="search"
              enablesReturnKeyAutomatically={true}
              clearButtonMode="while-editing"
              autoCapitalize="none"
              autoCorrect={false}
              blurOnSubmit={true}
              keyboardType="default"
              textContentType="none"
              selectTextOnFocus={true}
              onFocus={() => console.log('TextInput focused')}
              onBlur={() => console.log('TextInput blurred')}
            />
          </View>
        </View>

        <View style={styles.categoriesContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContent}>
            {categories.map(renderCategoryButton)}
          </ScrollView>
        </View>

        <FlatList
          data={styleModels}
          renderItem={renderStyleCard}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContainer}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  searchContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchInputContainer: {
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    top: 16,
    zIndex: 1,
  },
  searchInput: {
    paddingLeft: 40,
    paddingRight: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    fontSize: 14,
    backgroundColor: 'white',
    minHeight: 44,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  categoriesContent: {
    paddingBottom: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    marginRight: 8,
  },
  categoryButtonActive: {
    backgroundColor: '#3B82F6',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  categoryButtonTextActive: {
    color: 'white',
  },
  gridContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    overflow: 'hidden',
  },
  cardImage: {
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  likesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likesText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  useButton: {
    fontSize: 12,
    fontWeight: '500',
    color: '#3B82F6',
  },
});

export default GalleryScreen;