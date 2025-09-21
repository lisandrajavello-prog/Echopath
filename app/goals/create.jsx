import { useState } from 'react'
import { StyleSheet, Text, TextInput, Pressable, Keyboard, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useGoals } from '../../hooks/useGoals'
import { useRouter } from 'expo-router'
import { auth } from '../../firebaseConfig'

const Create = () => {
  const [goal, setGoal] = useState('')
  const [loading, setLoading] = useState(false)
  const { createGoal } = useGoals()
  const router = useRouter();

  const handleSubmit = async () => {
    if (!goal.trim() || loading) return;
    setLoading(true)

    await createGoal({
      title: goal,
      progress: 0,
      userId: auth.currentUser.uid,
      createdAt: new Date(),
    })

    setGoal('')
    Keyboard.dismiss()
    setLoading(false)
    router.push('/goals') // ✅ navigate to index
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Add a Place You Want to Go</Text>

      <TextInput
        style={styles.input}
        placeholder="Where do you want to go?"
        value={goal}
        onChangeText={setGoal}
      />

      <Pressable onPress={handleSubmit} style={styles.button} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Add Place</Text>
        )}
      </Pressable>
    </SafeAreaView>
  )
}

export default Create

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#F2F8F5',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
    marginBottom: 32,
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
})
