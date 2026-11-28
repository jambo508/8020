import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

type ProgressRingProps = {
  /** 0 to 1 */
  progress: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  trackColor?: string;
  fillColor?: string;
};

export function ProgressRing({
  progress,
  size = 120,
  strokeWidth = 10,
  label,
  trackColor = '#EEEEF0',
  fillColor = '#6D4FEE',
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped);

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={fillColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View className="absolute items-center justify-center">
        <Text className="text-2xl font-bold text-neutral-900">
          {Math.round(clamped * 100)}%
        </Text>
        {label ? <Text className="text-xs text-neutral-500">{label}</Text> : null}
      </View>
    </View>
  );
}

export default ProgressRing;
