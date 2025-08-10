# AI Image Tools - AI图像工具

<div align="center">
  <img src="./assets/logo.png" alt="AI Image Tools Logo" width="120" height="120">
  <br>
  <h3>强大的AI驱动图像处理移动应用</h3>
  <p>一键生成、转换和管理您的AI图像作品</p>
</div>

## ✨ 功能特性

### 🎨 AI图片转换
- **多种艺术风格**: 支持二次元、赛博朋克、水彩画、油画、素描、梦幻等多种艺术风格
- **智能转换**: 基于先进的AI算法，将普通图片转换为艺术作品
- **多种比例**: 支持1:1、16:9、9:16、4:3等多种图片比例
- **实时预览**: 转换过程可视化，实时显示处理进度

### 🏛️ 模型博物馆  
- **丰富的风格模型**: 精选多种高质量AI艺术风格模型
- **智能搜索**: 快速查找所需的艺术风格
- **分类浏览**: 按类型组织的风格模型，便于选择
- **一键使用**: 直接应用模型进行图像转换

### 💎 我的资产
- **作品管理**: 统一管理生成的图片和3D模型
- **积分系统**: 完善的积分机制，支持兑换码充值
- **多格式支持**: 支持图片和3D模型的预览、下载和分享
- **云端同步**: 安全存储您的创作成果

## 🚀 技术栈

### 前端技术
- **React Native 0.80.2**: 跨平台移动应用开发框架
- **TypeScript**: 静态类型检查，提升代码质量
- **React Navigation**: 流畅的页面导航体验
- **SafeAreaView**: 完美适配iPhone 16 Pro等设备的安全区域

### 架构特性
- **跨平台兼容**: 同时支持iOS和Android平台
- **响应式设计**: 适配各种屏幕尺寸和设备类型
- **组件化开发**: 高度可复用的UI组件
- **安全区域适配**: 完美支持刘海屏和灵动岛设备

## 📱 支持平台

- ✅ **iOS**: iPhone 12及以上版本，iOS 14.0+
- ✅ **Android**: Android 7.0+ (API Level 24+)
- ✅ **特殊适配**: 
  - iPhone 16 Pro 灵动岛适配
  - 各种屏幕比例优化
  - 键盘交互优化

## 🛠️ 开发环境

### 环境要求
```bash
# Node.js版本
node >= 18.0.0

# React Native CLI
npm install -g @react-native-community/cli

# 平台特定要求
# iOS: Xcode 14+, CocoaPods
# Android: Android Studio, JDK 17+
```

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/weiweiupup/aiTools.git
cd aiTools
```

2. **安装依赖**
```bash
npm install
```

3. **iOS设置**
```bash
cd ios
pod install
cd ..
```

4. **运行项目**
```bash
# iOS
npm run ios

# Android
npm run android

# 启动开发服务器
npm start
```

## 🏗️ 项目结构

```
AIImageTools/
├── src/
│   ├── components/          # 可复用组件
│   ├── screens/            # 页面组件
│   │   ├── TransformScreen.tsx    # AI图片转换页面
│   │   ├── GalleryScreen.tsx      # 模型博物馆页面
│   │   └── AssetsScreen.tsx       # 我的资产页面
│   ├── navigation/         # 导航配置
│   │   └── AppNavigator.tsx
│   └── assets/            # 静态资源
├── android/               # Android平台代码
├── ios/                  # iOS平台代码
├── package.json          # 项目配置
└── README.md            # 项目说明
```

## 🎯 核心功能展示

### 图像转换流程
1. 📤 **上传图片**: 支持相机拍摄或相册选择
2. 🎨 **选择风格**: 从多种AI艺术风格中选择
3. 📐 **设置比例**: 选择合适的图片输出比例  
4. ⚡ **一键生成**: AI智能处理，生成艺术作品
5. 💾 **保存分享**: 下载到本地或分享给朋友

### 用户体验优化
- **进度可视化**: 实时显示AI处理进度
- **Emoji图标**: 直观易懂的界面设计
- **安全区域适配**: 完美适配各种iOS设备
- **键盘交互**: 优化的搜索和输入体验

## 🔧 开发特色

### 样式系统
- 使用现代化的设计语言
- 支持深色/浅色主题切换
- 响应式布局设计
- 无障碍访问支持

### 性能优化
- 图片懒加载和缓存
- 组件级别的性能优化  
- 内存管理优化
- 启动速度优化

## 🤝 贡献指南

我们欢迎社区贡献！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 更新日志

### v1.0.0 (2024-01-15)
- ✨ 初始版本发布
- 🎨 AI图片转换功能
- 🏛️ 模型博物馆
- 💎 资产管理系统
- 📱 跨平台支持

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- React Native 社区提供的优秀框架
- 所有贡献者的辛勤工作
- AI技术让创意变为现实

## 📞 联系我们

- **项目地址**: [https://github.com/weiweiupup/aiTools](https://github.com/weiweiupup/aiTools)
- **问题反馈**: [Issues](https://github.com/weiweiupup/aiTools/issues)
- **功能建议**: [Discussions](https://github.com/weiweiupup/aiTools/discussions)

---

<div align="center">
  <p>⭐ 如果这个项目对您有帮助，请给我们一个星标！</p>
  <p>Made with ❤️ by the AI Image Tools Team</p>
</div>