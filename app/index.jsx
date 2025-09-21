import { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Alert,
} from "react-native";
import { Link, router } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";

const QUOTES = [
  "Breathe. You're doing your best.",
  "One step at a time — notice the ground under your feet.",
  "Walk slowly. Feel the world.",
  "Short pauses are tiny acts of self-care.",
  "Mindfulness is noticing — start with one breath.",
];

const BREATH_PHASES = [
  { label: "Breathe In", seconds: 4 },
  { label: "Hold", seconds: 4 },
  { label: "Breathe Out", seconds: 4 },
];

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [quote, setQuote] = useState("");
  const [walksToday, setWalksToday] = useState(0);
  const [isRelaxing, setIsRelaxing] = useState(false);

  // breathing exercise state
  const [breathing, setBreathing] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseRemaining, setPhaseRemaining] = useState(
    BREATH_PHASES[0].seconds
  );
  const breathIntervalRef = useRef(null);

  useEffect(() => {
    // pick a random quote on mount
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/auth/login");
      } else {
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  // breathing logic
  useEffect(() => {
    if (!breathing) {
      if (breathIntervalRef.current) {
        clearInterval(breathIntervalRef.current);
        breathIntervalRef.current = null;
      }
      setPhaseIndex(0);
      setPhaseRemaining(BREATH_PHASES[0].seconds);
      return;
    }

    breathIntervalRef.current = setInterval(() => {
      setPhaseRemaining((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIndex((old) => {
          const next = (old + 1) % BREATH_PHASES.length;
          setPhaseRemaining(BREATH_PHASES[next].seconds);
          return next;
        });
        return 0;
      });
    }, 1000);

    return () => {
      if (breathIntervalRef.current) {
        clearInterval(breathIntervalRef.current);
        breathIntervalRef.current = null;
      }
    };
  }, [breathing]);

  const handleAddWalk = () => {
    setWalksToday((n) => n + 1);
    Alert.alert(
      "Nice!",
      "You logged a walk — keep it up! 🎉🚶‍♀️🚶‍♂️",
      [{ text: "Thanks", style: "default" }]
    );
  };

  const user = auth.currentUser;

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        isRelaxing ? styles.relaxingBackground : styles.defaultBackground,
      ]}
    >
      <Text style={styles.appTitle}>EchoPath</Text>

      <Text style={styles.greeting}>
        Hello{" "}
        <Text style={styles.greetingName}>
          {user?.displayName || user?.email?.split?.("@")?.[0] || "friend"}
        </Text>
        — welcome back!
      </Text>

      {/* Walking Location Log */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Walking Location Log</Text>
        <Link style={styles.linkButton} href="/goals">
          Open Log
        </Link>
        <Link style={styles.linkButton} href="/goals/create">
          Add Place to Walk
        </Link>
      </View>

      {/* Mindful Moment */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Mindful Moment</Text>
        <Text style={styles.quote}>"{quote}"</Text>

        <View style={styles.breatheRow}>
          <Text style={styles.phaseLabel}>
            {BREATH_PHASES[phaseIndex].label} — {phaseRemaining}s
          </Text>
          <Pressable
            onPress={() => setBreathing((b) => !b)}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>
              {breathing ? "Stop" : "Start"} Breathing
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={() =>
            setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)])
          }
          style={styles.smallButton}
        >
          <Text style={styles.smallButtonText}>New Quote</Text>
        </Pressable>
      </View>

      {/* Today's Walks */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Walks</Text>
        <Text style={styles.walkCount}>{walksToday} walks</Text>
        <View style={styles.row}>
          <Pressable onPress={handleAddWalk} style={styles.button}>
            <Text style={styles.buttonText}>Log a Quick Walk 🚶</Text>
          </Pressable>

          <Pressable
            onPress={() =>
              Alert.alert(
                "Tip",
                "Try a 10–20 minute walk outdoors — notice one thing you haven't seen before."
              )
            }
            style={styles.smallButton}
          >
            <Text style={styles.smallButtonText}>Tip</Text>
          </Pressable>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footerRow}>
        <Pressable
          onPress={() => setIsRelaxing((r) => !r)}
          style={styles.footerButton}
        >
          <Text style={styles.footerButtonText}>
            {isRelaxing ? "Relaxing Mode: ON" : "Relaxing Mode: OFF"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 48,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  defaultBackground: {
    backgroundColor: "#F2F8F5",
  },
  relaxingBackground: {
    backgroundColor: "#E9FFF5",
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
    color: "#4CAF50",
  },
  greeting: {
    textAlign: "center",
    marginBottom: 18,
    fontSize: 16,
    color: "#333",
  },
  greetingName: {
    fontWeight: "700",
    color: "#0a7a5a",
  },
  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  linkButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: "#4CAF50",
    color: "white",
    borderRadius: 8,
    alignSelf: "flex-start",
    overflow: "hidden",
    fontWeight: "700",
  },
  quote: {
    fontStyle: "italic",
    marginBottom: 12,
  },
  breatheRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  phaseLabel: {
    fontWeight: "600",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: "#4CAF50",
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
  },
  smallButton: {
    marginTop: 8,
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d0d0d0",
  },
  smallButtonText: {
    fontSize: 13,
    fontWeight: "600",
  },
  walkCount: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  footerRow: {
    marginTop: "auto",
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  footerButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  footerButtonText: {
    fontWeight: "600",
  },
});

export default Home;
