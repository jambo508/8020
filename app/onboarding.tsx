import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../src/components';

export default function Onboarding() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <View className="mx-auto w-full max-w-xl flex-1 justify-center gap-6 p-6">
        <Text className="text-5xl">🎯</Text>
        <Text className="text-3xl font-bold text-neutral-900">
          Small, consistent wins beat perfect streaks.
        </Text>
        <Text className="text-base leading-6 text-neutral-600">
          8020 asks one simple yes/no question each morning about yesterday's habits. No
          quantities, no reasons — just frictionless check-ins that show you where you actually
          stand against your own 80/20.
        </Text>

        <View className="gap-3 pt-4">
          <Button label="Get started" onPress={() => router.push('/sign-up')} />
        </View>
      </View>
    </SafeAreaView>
  );
}
