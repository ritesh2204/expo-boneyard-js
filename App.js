import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Skeleton } from 'boneyard-js/native';

const BLOG_CARD_BONES = {
  width: 360,
  height: 128,
  bones: [
    [0, 0, 100, 128, 14],
    [5, 18, 78, 18, 6],
    [5, 50, 90, 14, 6],
    [5, 70, 64, 14, 6],
    [5, 96, 30, 14, 6],
  ],
};

function BlogCardContent({ title, excerpt, author }) {
  return (
    <View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardExcerpt}>{excerpt}</Text>
      <Text style={styles.cardAuthor}>{author}</Text>
    </View>
  );
}

export default function App() {
  const fixtureCards = useMemo(
    () => [
      {
        id: '1',
        title: 'Understanding Modern Web Performance',
        excerpt: 'Layout shift occurs when visible elements move during page load.',
        author: 'Sarah Chen',
      },
      {
        id: '2',
        title: 'React Native Layout Basics',
        excerpt: 'Flexbox rules are consistent, but small defaults can surprise you.',
        author: 'Alex Rivera',
      },
      {
        id: '3',
        title: 'Skeleton Screens That Match the UI',
        excerpt: 'Pre-captured bones reduce layout shift and keep placeholders honest.',
        author: 'Mina Patel',
      },
    ],
    []
  );

  const [cards, setCards] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      setCards(fixtureCards);
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [fixtureCards, isLoading]);

  const reload = () => {
    setCards(null);
    setIsLoading(true);
  };

  const contentCards = cards ?? fixtureCards;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Boneyard JS (Skeleton Example)</Text>

        {contentCards.map((card) => (
          <Skeleton
            key={card.id}
            loading={isLoading}
            initialBones={BLOG_CARD_BONES}
            style={styles.card}
            animate="shimmer"
            color="#e9e9ee"
            dark={false}
          >
            <BlogCardContent title={card.title} excerpt={card.excerpt} author={card.author} />
          </Skeleton>
        ))}

        <Pressable style={styles.button} onPress={reload}>
          <Text style={styles.buttonText}>
            {isLoading ? 'Loading…' : 'Reload'}
          </Text>
        </Pressable>
      </ScrollView>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f6f6f8',
  },
  container: {
    paddingHorizontal: 18,
    paddingTop: 72,
    paddingBottom: 24,
    gap: 16,
  },
  title: {
    color: '#111114',
    fontSize: 20,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: '#e6e6ea',
  },
  cardTitle: {
    color: '#111114',
    fontSize: 16,
    fontWeight: '700',
  },
  cardExcerpt: {
    color: '#4b4b52',
    fontSize: 14,
    lineHeight: 20,
  },
  cardAuthor: {
    color: '#6a6a73',
    fontSize: 13,
    fontWeight: '600',
  },
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#111114',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
});
