import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, TextField } from '../src/components';
import { useAppStore } from '../src/store/useAppStore';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUp() {
  const router = useRouter();
  const signIn = useAppStore((s) => s.signIn);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();

  function handleContinue() {
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Enter a valid email address');
      return;
    }
    setError(undefined);
    // Local-only for now — no backend auth yet. A real magic-link email
    // would be sent here once a backend is wired up.
    signIn(email.trim());
    router.replace('/habits');
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <View className="mx-auto w-full max-w-xl flex-1 justify-center gap-6 p-6">
        <View className="gap-1">
          <Text className="text-2xl font-bold text-neutral-900">Sign up</Text>
          <Text className="text-base text-neutral-600">
            We'll use this to remember your habits and progress.
          </Text>
        </View>

        <TextField
          label="Email"
          placeholder="you@example.com"
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
          value={email}
          onChangeText={setEmail}
          error={error}
          onSubmitEditing={handleContinue}
        />

        <Button label="Continue" onPress={handleContinue} />
      </View>
    </SafeAreaView>
  );
}
