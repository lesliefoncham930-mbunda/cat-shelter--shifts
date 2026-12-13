import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, BackHandler, Pressable, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AppCtx, AppState, Route } from './src/AppContext';
import { INITIAL_SHIFTS, Shift, VOLUNTEERS, openSpots, volunteer } from './src/data';
import { BOTTOM_INSET, C, SHIFT_TYPES, shadow } from './src/theme';
import { T } from './src/ui';
import ShiftsScreen from './src/screens/ShiftsScreen';
import ShiftDetailScreen from './src/screens/ShiftDetailScreen';
import CatsScreen from './src/screens/CatsScreen';
import ProfileSheet from './src/ProfileSheet';

export default function App() {
  const [userId, setUserId] = useState('aino');
  const [largeText, setLargeText] = useState(false);
  const [shifts, setShifts] = useState<Shift[]>(INITIAL_SHIFTS);
  const [route, setRoute] = useState<Route>({ name: 'tabs', tab: 'shifts' });
  const [lastTab, setLastTab] = useState<'shifts' | 'cats'>('shifts');
  const [profileOpen, setProfileOpen] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState('');
  const anim = useRef(new Animated.Value(0)).current;
  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    anim.stopAnimation();
    Animated.sequence([
      Animated.spring(anim, { toValue: 1, useNativeDriver: true }),
      Animated.delay(2200),
      Animated.timing(anim, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start();
  }, [anim]);

  const user = volunteer(userId);

  const update = (id: string, fn: (s: Shift) => Shift) => setShifts(prev => prev.map(s => (s.id === id ? fn(s) : s)));
  const label = (id: string) => {
    const s = shifts.find(x => x.id === id)!;
    return `${SHIFT_TYPES[s.type].short} shift`;
  };

  const navigate = (r: Route) => {
    if (r.name === 'tabs') setLastTab(r.tab);
    setRoute(r);
  };

  // Android back button returns from the detail screen.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (route.name === 'detail') { setRoute({ name: 'tabs', tab: lastTab }); return true; }
      return false;
    });
    return () => sub.remove();
  }, [route, lastTab]);

  const state: AppState = useMemo(() => ({
    user,
    setUser: (id: string) => {
      setUserId(id);
      setLargeText(!!VOLUNTEERS.find(v => v.id === id)?.largeText);
      setRoute({ name: 'tabs', tab: 'shifts' });
    },
    largeText,
    setLargeText,
    scale: largeText ? 1.25 : 1,
    shifts,
    signUp: id => {
      update(id, s => ({ ...s, assigned: [...s.assigned, user.id], helpRequested: openSpots(s) > 1 && s.helpRequested }));
      toast(`🎉 You're signed up for the ${label(id)}!`);
    },
    requestSwap: id => {
      update(id, s => ({ ...s, swapFrom: user.id }));
      toast('⇄ Swap request posted. Volunteers who are free get notified.');
    },
    cancelSwap: id => {
      update(id, s => ({ ...s, swapFrom: null }));
      toast('👍 Great, you are back on the shift.');
    },
    takeOver: id => {
      const from = shifts.find(s => s.id === id)?.swapFrom;
      update(id, s => ({ ...s, assigned: s.assigned.map(a => (a === s.swapFrom ? user.id : a)), swapFrom: null }));
      toast(`💛 Thanks! You took over ${from ? volunteer(from).name : 'the'}'s spot.`);
    },
    askForHelp: id => {
      update(id, s => ({ ...s, helpRequested: true }));
      toast('📣 Request sent to 12 available volunteers. No phone calls needed!');
    },
    navigate,
    toast,
    openProfile: () => setProfileOpen(true),
  }), [user, largeText, shifts, toast, lastTab]); // eslint-disable-line react-hooks/exhaustive-deps

  const activeTab = route.name === 'tabs' ? route.tab : null;

  return (
    <AppCtx.Provider value={state}>
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <StatusBar style="light" />
        {route.name === 'detail' ? (
          <ShiftDetailScreen shiftId={route.shiftId} />
        ) : route.tab === 'shifts' ? (
          <ShiftsScreen />
        ) : (
          <CatsScreen />
        )}

        {/* Bottom tab bar (hidden on the detail screen so the action button is never covered) */}
        {activeTab && (
          <View style={[styles.tabBar, { bottom: BOTTOM_INSET }]}>
            {([
              { key: 'shifts', icon: '📅', label: 'Shifts' },
              { key: 'cats', icon: '🐱', label: 'Cats' },
            ] as const).map(tab => {
              const on = activeTab === tab.key;
              return (
                <Pressable key={tab.key} onPress={() => navigate({ name: 'tabs', tab: tab.key })} style={[styles.tab, on && styles.tabOn]} accessibilityRole="tab" accessibilityState={{ selected: on }}>
                  <T size={18}>{tab.icon}</T>
                  <T size={14} weight="800" color={on ? '#fff' : C.sub}>{tab.label}</T>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Toast */}
        <Animated.View
          pointerEvents="none"
          style={[styles.toast, { bottom: BOTTOM_INSET + 90, opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }] }]}
        >
          <T size={15} weight="700" color="#fff" style={{ textAlign: 'center' }}>{toastMsg}</T>
        </Animated.View>

        <ProfileSheet visible={profileOpen} onClose={() => setProfileOpen(false)} />
      </View>
    </AppCtx.Provider>
  );
}

const styles = StyleSheet.create({
  tabBar: { position: 'absolute', left: 40, right: 40, flexDirection: 'row', backgroundColor: C.card, borderRadius: 999, padding: 6, gap: 6, ...shadow, elevation: 8 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 12, borderRadius: 999 },
  tabOn: { backgroundColor: C.ink },
  toast: { position: 'absolute', left: 24, right: 24, backgroundColor: C.ink, paddingVertical: 14, paddingHorizontal: 18, borderRadius: 18, ...shadow, elevation: 10 },
});
