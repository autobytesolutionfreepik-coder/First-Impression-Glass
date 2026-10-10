'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { colors, fonts } from '@/theme/tokens';

export type FieldName = 'name' | 'email' | 'phone' | 'subject' | 'message';
type FieldDef = { name: FieldName; label: string; half?: boolean; rows?: number };

type Props = {
  fields: FieldDef[];
  submitLabel: string;
  source: string;
  /** 'filled' = white boxes on grey (quote card); 'outlined' = 2px grey border (contact). */
  look: 'filled' | 'outlined';
  fullWidthSubmit?: boolean;
  extra?: Record<string, string | number>;
  onSuccess?: () => void;
  initial?: Partial<Record<FieldName, string>>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(name: FieldName, v: string): string {
  const val = v.trim();
  if (name === 'phone') return val && !/^[+()\-\s\d]{7,20}$/.test(val) ? 'Enter a valid phone number' : '';
  if (name === 'subject') return '';
  if (!val) return 'This field is required';
  if (name === 'email' && !EMAIL.test(val)) return 'Enter a valid email address';
  if (name === 'message' && val.length < 10) return 'Please write at least 10 characters';
  return '';
}

export default function LeadForm({ fields, submitLabel, source, look, fullWidthSubmit, extra, onSuccess, initial }: Props) {
  const empty = Object.fromEntries(fields.map((f) => [f.name, initial?.[f.name] ?? ''])) as Record<FieldName, string>;
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<FieldName, string>> = {};
    fields.forEach((f) => {
      const err = validate(f.name, values[f.name]);
      if (err) next[f.name] = err;
    });
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, source, ...extra }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setValues(empty);
      setToast({ ok: true, msg: 'Thank you! We will get back to you within one business day.' });
      onSuccess?.();
    } catch (err) {
      setToast({ ok: false, msg: err instanceof Error ? err.message : 'Could not send your message.' });
    } finally {
      setLoading(false);
    }
  };

  const fieldSx =
    look === 'filled'
      ? {
          '& .MuiOutlinedInput-root': { bgcolor: '#fff', fontFamily: fonts.heading, fontSize: { xs: 16, md: 15 } },
          '& .MuiOutlinedInput-notchedOutline': { border: '1px solid transparent' },
          '& .Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.primary },
          '& .MuiInputLabel-root': { fontFamily: fonts.heading, color: '#C2C2C2' },
        }
      : {
          '& .MuiOutlinedInput-root': { fontFamily: fonts.body, fontSize: 16 },
          '& .MuiOutlinedInput-notchedOutline': { border: `2px solid ${colors.muted}` },
          '& .MuiInputLabel-root': { fontFamily: fonts.body, color: '#757575' },
        };

  return (
    <Box component="form" noValidate onSubmit={onSubmit} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: look === 'filled' ? 2.75 : 2 }}>
      {fields.map((f) => (
        <TextField
          key={f.name}
          name={f.name}
          label={f.label}
          type={f.name === 'email' ? 'email' : f.name === 'phone' ? 'tel' : 'text'}
          autoComplete={f.name === 'name' ? 'name' : f.name}
          value={values[f.name]}
          onChange={(e) => {
            setValues((v) => ({ ...v, [f.name]: e.target.value }));
            if (errors[f.name]) setErrors((er) => ({ ...er, [f.name]: '' }));
          }}
          onBlur={(e) => setErrors((er) => ({ ...er, [f.name]: validate(f.name, e.target.value) }))}
          error={Boolean(errors[f.name])}
          helperText={errors[f.name] || ' '}
          multiline={Boolean(f.rows)}
          minRows={f.rows}
          size={look === 'outlined' ? 'small' : 'medium'}
          sx={{ gridColumn: f.half ? 'auto' : '1 / -1', ...fieldSx, '& .MuiFormHelperText-root': { mx: 0, minHeight: 0, mt: 0.25 } }}
        />
      ))}
      <Box sx={{ gridColumn: '1 / -1' }}>
        <Button
          type="submit"
          variant="contained"
          disabled={loading}
          fullWidth={fullWidthSubmit}
          sx={{ minWidth: 150, minHeight: { xs: 52, md: fullWidthSubmit ? 64 : 55 } }}
        >
          {loading ? <CircularProgress size={22} color="inherit" /> : submitLabel}
        </Button>
      </Box>
      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast?.ok ? 'success' : 'error'} variant="filled" onClose={() => setToast(null)} sx={{ borderRadius: 0 }}>
          {toast?.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
