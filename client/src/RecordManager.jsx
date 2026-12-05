import { useEffect, useState } from 'react';
import { apiRequest } from './api';

function getFieldValue(record, field) {
  const value = String(record?.[field.name] ?? '');
  return field.type === 'date' ? value.slice(0, 10) : value;
}

export default function RecordManager({
  heading,
  itemName,
  endpoint,
  fields,
  session,
}) {
  const isAdmin = session?.user?.role === 'admin';
  const [records, setRecords] = useState([]);
  const [draft, setDraft] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;

    apiRequest(endpoint)
      .then((data) => {
        if (active) setRecords(data);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [endpoint]);

  function resetForm() {
    setEditingId(null);
    setDraft({});
  }

  function startEditing(record) {
    setActionError('');
    setMessage('');
    setEditingId(record._id);
    setDraft(
      Object.fromEntries(
        fields.map((field) => [field.name, getFieldValue(record, field)])
      )
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isAdmin || isSaving) return;

    const body = Object.fromEntries(
      fields.map((field) => [field.name, (draft[field.name] ?? '').trim()])
    );

    setIsSaving(true);
    setActionError('');
    setMessage('');

    try {
      await apiRequest(editingId ? `${endpoint}/${editingId}` : endpoint, {
        method: editingId ? 'PUT' : 'POST',
        body,
        token: session.token,
      });

      setMessage(editingId ? 'Changes saved.' : 'Record added.');
      resetForm();
    } catch (error) {
      setActionError(error.message);
      setIsSaving(false);
      return;
    }

    try {
      setRecords(await apiRequest(endpoint));
      setLoadError('');
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!isAdmin || isSaving) return;
    if (!window.confirm(`Delete this ${itemName}?`)) return;

    setIsSaving(true);
    setActionError('');
    setMessage('');

    try {
      await apiRequest(`${endpoint}/${id}`, {
        method: 'DELETE',
        token: session.token,
      });

      setRecords((current) => current.filter((record) => record._id !== id));
      if (editingId === id) resetForm();
      setMessage('Record deleted.');
    } catch (error) {
      setActionError(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <h2>{heading}</h2>

      {isLoading && <p role="status">Loading…</p>}
      {loadError && <p role="alert">Could not load records. {loadError}</p>}
      {actionError && <p role="alert">{actionError}</p>}
      {message && <p role="status">{message}</p>}

      {isAdmin && (
        <form onSubmit={handleSubmit}>
          <h3>{editingId ? `Edit ${itemName}` : `Add ${itemName}`}</h3>

          <fieldset disabled={isSaving}>
            {fields.map((field) => {
              const inputProps = {
                id: `record-${field.name}`,
                name: field.name,
                value: draft[field.name] ?? '',
                required: field.required,
                onChange: (event) => {
                  const value = event.target.value;
                  setDraft((current) => ({ ...current, [field.name]: value }));
                },
              };

              return (
                <div key={field.name}>
                  <label htmlFor={inputProps.id}>{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea {...inputProps} rows={4} />
                  ) : (
                    <input {...inputProps} type={field.type || 'text'} />
                  )}
                </div>
              );
            })}

            <button type="submit">
              {isSaving ? 'Saving…' : editingId ? 'Save Changes' : `Add ${itemName}`}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </fieldset>
        </form>
      )}

      {!isLoading && !loadError && records.length === 0 && (
        <p>No records saved yet.</p>
      )}

      {records.map((record) => (
        <article key={record._id}>
          {fields.map((field) => {
            const value = getFieldValue(record, field);

            return value ? (
              <p key={field.name}>
                <strong>{field.label}:</strong> {value}
              </p>
            ) : null;
          })}

          {isAdmin && (
            <>
              <button type="button" disabled={isSaving} onClick={() => startEditing(record)}>
                Edit
              </button>
              <button type="button" disabled={isSaving} onClick={() => handleDelete(record._id)}>
                Delete
              </button>
            </>
          )}
        </article>
      ))}
    </div>
  );
}