// ============================================================
// LESSON: Full CRUD on one screen (saved with AsyncStorage)
// ------------------------------------------------------------
//   CREATE -> "Post Review"    -> addReview()
//   READ   -> list on load     -> getReviews()
//   UPDATE -> "Edit" + "Save"  -> updateReview()
//   DELETE -> "Delete"         -> deleteReview()
//
// The same form is used to create AND edit:
//   editingId === null -> we are creating a new review
//   editingId === 'abc' -> we are editing review 'abc'
// ============================================================
import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import AppTextInput from '../components/AppTextInput';
import AppButton from '../components/AppButton';
import { validateReview } from '../utils/validation';
import { addReview, getReviews, updateReview, deleteReview } from '../storage/reviewsStorage';

const EMPTY_FORM = { name: '', rating: 0, comment: '' };

export default function ReviewsScreen({ route }) {
  const { productId, title } = route.params;

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // READ
  const loadReviews = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError('');
      setReviews(await getReviews(productId));
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleChange = (field, value) => setValues({ ...values, [field]: value });

  const resetForm = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setEditingId(null);
  };

  // CREATE or UPDATE
  const handleSubmit = async () => {
    const foundErrors = validateReview(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    const data = { name: values.name.trim(), rating: values.rating, comment: values.comment.trim() };

    try {
      setSaving(true);
      if (editingId) {
        await updateReview(editingId, data);
      } else {
        await addReview({ productId, ...data });
      }
      resetForm();
      await loadReviews(); // read again to show the latest data
    } catch (err) {
      setErrors({ comment: err.message });
    } finally {
      setSaving(false);
    }
  };

  // put an existing review into the form
  const startEdit = (review) => {
    setEditingId(review.id);
    setValues({ name: review.name, rating: review.rating, comment: review.comment });
    setErrors({});
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await deleteReview(id);
      if (editingId === id) resetForm();
      await loadReviews();
    } catch (err) {
      setLoadError(err.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.product} numberOfLines={2}>{title}</Text>

      {/* ---------- form ---------- */}
      <Text style={styles.heading}>{editingId ? 'Edit your review' : 'Write a review'}</Text>

      <AppTextInput
        label="Your name"
        value={values.name}
        onChangeText={(t) => handleChange('name', t)}
        error={errors.name}
      />

      <Text style={styles.label}>Rating</Text>
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable key={n} onPress={() => handleChange('rating', n)}>
            <Text style={styles.star}>{n <= values.rating ? '★' : '☆'}</Text>
          </Pressable>
        ))}
      </View>
      {errors.rating ? <Text style={styles.error}>{errors.rating}</Text> : null}

      <AppTextInput
        label="Comment"
        value={values.comment}
        onChangeText={(t) => handleChange('comment', t)}
        multiline
        style={{ minHeight: 80, textAlignVertical: 'top' }}
        error={errors.comment}
      />

      <AppButton title={editingId ? 'Save Changes' : 'Post Review'} onPress={handleSubmit} loading={saving} />
      {editingId ? (
        <AppButton title="Cancel" variant="secondary" onPress={resetForm} style={{ marginTop: 8 }} />
      ) : null}

      {/* ---------- list ---------- */}
      <Text style={[styles.heading, { marginTop: 24 }]}>Reviews ({reviews.length})</Text>

      {loading ? <Text style={styles.muted}>Loading reviews...</Text> : null}
      {loadError ? <Text style={styles.error}>{loadError}</Text> : null}
      {!loading && reviews.length === 0 ? <Text style={styles.muted}>No reviews yet. Be the first!</Text> : null}

      {reviews.map((review) => (
        <View key={review.id} style={styles.review}>
          <Text style={styles.reviewName}>
            {review.name} · {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
          </Text>
          <Text style={styles.reviewComment}>{review.comment}</Text>
          <View style={styles.reviewButtons}>
            <AppButton title="Edit" variant="secondary" onPress={() => startEdit(review)} style={styles.smallBtn} />
            <AppButton title="Delete" variant="danger" onPress={() => handleDelete(review.id)} style={styles.smallBtn} />
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  product: { fontSize: 16, color: '#6b7280', marginBottom: 12 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, color: '#374151' },
  stars: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  star: { fontSize: 32, color: '#f59e0b' },
  error: { color: '#dc2626', marginBottom: 10 },
  muted: { color: '#6b7280' },
  review: { padding: 12, backgroundColor: '#f9fafb', borderRadius: 10, marginBottom: 10 },
  reviewName: { fontWeight: '700' },
  reviewComment: { marginTop: 4 },
  reviewButtons: { flexDirection: 'row', gap: 8, marginTop: 8 },
  smallBtn: { paddingVertical: 6 },
});
