import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome';

import GalleryScreen from '../screens/GalleryScreen';
import TransformScreen from '../screens/TransformScreen';
import AssetsScreen from '../screens/AssetsScreen';

const Tab = createBottomTabNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarIcon: ({focused, color, size}) => {
            let iconName: string;

            if (route.name === '模型博物馆') {
              iconName = 'search';
            } else if (route.name === '图片转换') {
              iconName = 'image';
            } else if (route.name === '我的资产') {
              iconName = 'user';
            } else {
              iconName = 'circle';
            }

            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#3B82F6',
          tabBarInactiveTintColor: '#9CA3AF',
          tabBarStyle: {
            backgroundColor: 'white',
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
            paddingBottom: 5,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
          headerShown: false,
        })}>
        <Tab.Screen name="模型博物馆" component={GalleryScreen} />
        <Tab.Screen name="图片转换" component={TransformScreen} />
        <Tab.Screen name="我的资产" component={AssetsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;