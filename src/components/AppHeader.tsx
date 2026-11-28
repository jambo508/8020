import { Link, usePathname } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useAppStore } from '../store/useAppStore';

const NAV_LINKS = [
  { href: '/check-in', label: 'Check-in' },
  { href: '/metrics', label: 'Metrics' },
  { href: '/habits', label: 'Habits' },
] as const;

export function AppHeader() {
  const pathname = usePathname();
  const email = useAppStore((s) => s.email);
  const signOut = useAppStore((s) => s.signOut);

  return (
    <View className="w-full border-b border-neutral-100 bg-neutral-0 px-4 py-3">
      <View className="mx-auto flex w-full max-w-xl flex-row items-center justify-between">
        <Text className="text-lg font-bold text-accent-500">8020</Text>

        {email ? (
          <View className="flex-row items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href as any} asChild>
                <Pressable>
                  <Text
                    className={
                      pathname === link.href
                        ? 'text-sm font-semibold text-accent-600'
                        : 'text-sm text-neutral-500'
                    }
                  >
                    {link.label}
                  </Text>
                </Pressable>
              </Link>
            ))}
            <Pressable onPress={signOut}>
              <Text className="text-sm text-neutral-400">Sign out</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export default AppHeader;
