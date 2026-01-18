import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import Layout from './components/Layout'
import FoodForm from './components/FoodForm'
import Stats from './components/Stats'
import History from './components/History'
import FoodConsumedToday from './components/FoodConsumedToday'
import Authentication from './components/Authentication'
import DateNavigator from './components/DateNavigator'
import { db } from './firebase'
import { doc, setDoc, onSnapshot } from 'firebase/firestore'
import { useAuth } from './contexts/AuthContext'

function App() {
  const [history, setHistory] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { currentUser } = useAuth();

  useEffect(() => {

    if (!currentUser) {
      // Clear all user data on logout
      setHistory({});
      return;
    }

    // Subscribe to user data in Firestore
    // Subscribe to user data in Firestore
    const docRef = doc(db, "users", currentUser.uid);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {

      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.history) {
          setHistory(data.history);
        } else {
          // New user with no data yet
          setHistory({});
        }
      } else {
        // New user document doesn't exist yet
        // New user document doesn't exist yet
        setHistory({});
      }
    });

    return () => {
      unsubscribe();
    }
  }, [currentUser]);

  async function handleAddFood(name, cost, timestamp) {
    if (!currentUser) {
      setShowModal(true);
      return;
    }

    const newEntry = {
      name: name,
      cost: parseFloat(cost) || 0
    };

    const newHistory = {
      ...history,
      [timestamp || new Date().toISOString()]: newEntry
    };

    setHistory(newHistory); // Optimistic update

    // Save to Firestore
    try {
      const userRef = doc(db, "users", currentUser.uid);
      await setDoc(userRef, { history: newHistory }, { merge: true });
    } catch (err) {
      console.error("Error saving data: ", err);
    }
  }

  async function handleDeleteFood(timestamp) {
    if (!currentUser) {
      return;
    }

    // Confirm deletion
    const entry = history[timestamp];
    if (!entry) return;

    const confirmDelete = window.confirm(
      `Delete "${entry.name}" ($${entry.cost.toFixed(2)})?`
    );

    if (!confirmDelete) return;

    // Remove entry from history
    const newHistory = { ...history };
    delete newHistory[timestamp];

    setHistory(newHistory); // Optimistic update

    // Save to Firestore
    try {
      const userRef = doc(db, "users", currentUser.uid);
      await setDoc(userRef, { history: newHistory }, { merge: true });
    } catch (err) {
      console.error("Error deleting data: ", err);
    }
  }

  function handleShowModal() {
    setShowModal(true);
  }

  function handleCloseModal() {
    setShowModal(false);
  }

  return (
    <Layout handleShowModal={handleShowModal}>
      <Hero handleShowModal={handleShowModal} />
      <DateNavigator selectedDate={selectedDate} onDateChange={setSelectedDate} />
      <FoodForm onAddFood={handleAddFood} handleShowModal={handleShowModal} selectedDate={selectedDate} />
      <FoodConsumedToday history={history} selectedDate={selectedDate} onDeleteFood={handleDeleteFood} />
      <Stats history={history} selectedDate={selectedDate} />
      <History history={history} selectedDate={selectedDate} onDeleteFood={handleDeleteFood} />
      {showModal && <Authentication handleCloseModal={handleCloseModal} />}
    </Layout>
  )
}

export default App;
