import { Redirect } from 'expo-router';
import { useAppStore } from '../src/store/useAppStore';

export default function Index() {
  const email = useAppStore((s) => s.email);
  const habits = useAppStore((s) => s.habits);

  if (!email) return <Redirect href="/onboarding" />;
  if (habits.length === 0) return <Redirect href="/habits" />;
  return <Redirect href="/check-in" />;
}
