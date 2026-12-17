import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { RecipeCategory, RecipeDifficulty } from '../types/recipe';
import { toRecipeData, validateRecipe } from '../utils/validateRecipe';
import type { RecipeFormData, RecipeFormValues } from '../utils/validateRecipe';
import FormField from './FormField';
import ErrorMessage from './ErrorMessage';

const CATEGORIES: RecipeCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack'];
const DIFFICULTIES: RecipeDifficulty[] = ['Easy', 'Medium', 'Hard'];

const emptyValues: RecipeFormValues = {
  title: '',
  category: 'Dinner',
  difficulty: 'Easy',
  prepTimeMinutes: '',
  servings: '',
  ingredients: '',
  instructions: '',
};

interface RecipeFormProps {
  initialValues?: RecipeFormValues;
  submitLabel: string;
  cancelTo: string;
  onSubmit: (data: RecipeFormData) => Promise<void>;
}

type FieldChange = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

function RecipeForm({ initialValues = emptyValues, submitLabel, cancelTo, onSubmit }: RecipeFormProps) {
  const [values, setValues] = useState<RecipeFormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof RecipeFormValues, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateRecipe(values);
  const isValid = Object.keys(errors).length === 0;

  // Errors appear only after the user has left a field, not while typing the first character
  const errorFor = (field: keyof RecipeFormValues) => (touched[field] ? errors[field] : undefined);

  const handleChange = (field: keyof RecipeFormValues) => (event: FieldChange) => {
    setValues((previous) => ({ ...previous, [field]: event.target.value }));
  };

  const handleBlur = (field: keyof RecipeFormValues) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(toRecipeData(values));
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <form className="recipe-form" onSubmit={handleSubmit} noValidate>
      {submitError && <ErrorMessage message={submitError} />}

      <FormField id="title" label="Title" error={errorFor('title')}>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={handleChange('title')}
          onBlur={handleBlur('title')}
          aria-invalid={Boolean(errorFor('title'))}
          aria-describedby={errorFor('title') ? 'title-error' : undefined}
        />
      </FormField>

      <FormField id="category" label="Category">
        <select id="category" value={values.category} onChange={handleChange('category')}>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="difficulty" label="Difficulty">
        <select id="difficulty" value={values.difficulty} onChange={handleChange('difficulty')}>
          {DIFFICULTIES.map((difficulty) => (
            <option key={difficulty} value={difficulty}>
              {difficulty}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="prepTimeMinutes" label="Preparation time (minutes)" error={errorFor('prepTimeMinutes')}>
        <input
          id="prepTimeMinutes"
          type="number"
          min="1"
          value={values.prepTimeMinutes}
          onChange={handleChange('prepTimeMinutes')}
          onBlur={handleBlur('prepTimeMinutes')}
          aria-invalid={Boolean(errorFor('prepTimeMinutes'))}
          aria-describedby={errorFor('prepTimeMinutes') ? 'prepTimeMinutes-error' : undefined}
        />
      </FormField>

      <FormField id="servings" label="Servings" error={errorFor('servings')}>
        <input
          id="servings"
          type="number"
          min="1"
          max="50"
          value={values.servings}
          onChange={handleChange('servings')}
          onBlur={handleBlur('servings')}
          aria-invalid={Boolean(errorFor('servings'))}
          aria-describedby={errorFor('servings') ? 'servings-error' : undefined}
        />
      </FormField>

      <FormField
        id="ingredients"
        label="Ingredients"
        hint="Write one ingredient per line."
        error={errorFor('ingredients')}
      >
        <textarea
          id="ingredients"
          rows={5}
          value={values.ingredients}
          onChange={handleChange('ingredients')}
          onBlur={handleBlur('ingredients')}
          aria-invalid={Boolean(errorFor('ingredients'))}
          aria-describedby={errorFor('ingredients') ? 'ingredients-error' : undefined}
        />
      </FormField>

      <FormField id="instructions" label="Instructions" error={errorFor('instructions')}>
        <textarea
          id="instructions"
          rows={6}
          value={values.instructions}
          onChange={handleChange('instructions')}
          onBlur={handleBlur('instructions')}
          aria-invalid={Boolean(errorFor('instructions'))}
          aria-describedby={errorFor('instructions') ? 'instructions-error' : undefined}
        />
      </FormField>

      <div className="form-actions">
        <button type="submit" className="button" disabled={!isValid || submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
        <Link to={cancelTo} className="button button--secondary">
          Cancel
        </Link>
      </div>
      {!isValid && <p className="form-field__hint">Complete all required fields to enable the button.</p>}
    </form>
  );
}

export default RecipeForm;