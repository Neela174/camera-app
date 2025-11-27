import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { PinchGestureHandler } from 'react-native-gesture-handler';
import Animated, {
    useAnimatedGestureHandler,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

const ZoomableImage = ({ uri }) => {
  const scale = useSharedValue(1);

  const pinchHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      scale.value = event.scale;
    },
    onEnd: () => {
      scale.value = withTiming(1, { duration: 200 });
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <PinchGestureHandler onGestureEvent={pinchHandler}>
      <Animated.View style={animatedStyle}>
        <Image source={{ uri }} style={styles.image} resizeMode="contain" />
      </Animated.View>
    </PinchGestureHandler>
  );
};

export default ZoomableImage;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 250,
  },
});
