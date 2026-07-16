import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppChrome from '../components/AppChrome';
import { useToast } from '../components/Toast';
import { apiFetch } from '../lib/api';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function statusBadge(status) {
  return status === 'ACTIVE'
    ? { bg: 'var(--ok-bg)', fg: 'var(--ok-fg)', label: 'Active' }
    : { bg: 'var(--bad-bg)', fg: 'var(--bad-fg)', label: 'Suspended' };
}

function memberTypeBadge(type) {
  const label = type ? type.charAt(0) + type.slice(1).toLowerCase() : '—';
  return { label, bg: 'var(--primary-soft)', fg: 'var(--primary)' };
}

function Badge({ bg, fg, label }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 9999, font: '600 11.5px var(--ui)', background: bg, color: fg, letterSpacing: '.02em', textTransform: 'uppercase' }}>
      {label}
    </span>
  );
}

function Avatar({ name, size = 40 }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: size, height: size, borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary)', font: `600 ${size * 0.38}px var(--ui)`, flexShrink: 0 }}>
      {name?.[0]?.toUpperCase() ?? 'U'}
    </span>
  );
}

export default function Members() {
  const toast    = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [query,    setQuery]    = useState('');
  const [results,  setResults]  = useState(null);
  const [member,   setMember]   = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [toggling, setToggling] = useState(false);
  const [error,    setError]    = useState('');

  useEffect(() => {
    const uid = new URLSearchParams(location.search).get('uid');
    if (uid) {
      lookupById(uid);
    } else {
      inputRef.current?.focus();
    }
  }, [location.search]);

  async function lookupById(id) {
    setLoading(true);
    setError('');
    setResults(null);
    setMember(null);
    try {
      const u = await apiFetch(`/api/users/${id}`);
      setMember(u);
      setQuery(u.full_name);
    } catch (err) {
      setError(err?.status === 404 ? 'No account found with that ID.' : 'Unable to retrieve member record. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(e) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    if (UUID_RE.test(q)) {
      lookupById(q);
      return;
    }
    // No search endpoint: show fallback hint as a single "result" prompting ID entry
    setResults([]);
    setMember(null);
    setError('');
  }

  function handleQueryChange(e) {
    setQuery(e.target.value);
    if (member || error) {
      setMember(null);
      setError('');
      setResults(null);
      navigate('/dashboard/members', { replace: true });
    }
  }

  function selectMember(m) {
    setMember(m);
    setQuery(m.full_name);
    navigate(`/dashboard/members?uid=${m.user_id}`, { replace: true });
  }

  function handleBack() {
    setMember(null);
    setQuery('');
    setResults(null);
    setError('');
    navigate('/dashboard/members', { replace: true });
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  async function toggleStatus() {
    if (!member) return;
    const newStatus = member.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    setToggling(true);
    try {
      const updated = await apiFetch(`/api/users/${member.user_id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
      setMember(updated);
      toast(
        `${updated.full_name}'s account is now ${newStatus === 'ACTIVE' ? 'active' : 'suspended'}.`,
        newStatus === 'ACTIVE' ? 'Account has been reactivated.' : 'Account access has been suspended.'
      );
    } catch {
      toast('Failed to update account status. Please try again.');
    } finally {
      setToggling(false);
    }
  }

  const bd     = member ? statusBadge(member.status) : null;
  const mtBadge = member ? memberTypeBadge(member.member_type) : null;
  const idRow  = member?.member_type === 'STAFF'
    ? { k: 'Staff ID',      v: member.staff_id  || '—' }
    : member?.member_type === 'STUDENT'
    ? { k: 'Index number',  v: member.matric_no || '—' }
    : null;

  const showNoIdHint = results !== null && results.length === 0 && !UUID_RE.test(query.trim());

  return (
    <AppChrome>
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '40px 24px 90px', animation: 'fadeUp .35s ease' }}>
        <h1 style={{ font: '600 1.75rem/1.2 var(--ui)', letterSpacing: '-.01em', margin: '0 0 24px' }}>Members</h1>

        {/* Search bar */}
        <form onSubmit={handleSearch} style={{ position: 'relative', marginBottom: 20 }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--faint)', pointerEvents: 'none' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={handleQueryChange}
            placeholder="Search by name, email, index number, or member ID"
            style={{ width: '100%', boxSizing: 'border-box', padding: '12px 44px 12px 40px', border: '1px solid var(--border-strong)', borderRadius: 10, font: '400 15px var(--ui)', background: 'var(--surface)', color: 'var(--text)', outline: 'none' }}
            onFocus={e  => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(27,54,93,.12)'; }}
            onBlur={e   => { e.target.style.borderColor = 'var(--border-strong)'; e.target.style.boxShadow = 'none'; }}
          />
          {query && (
            <button type="button" onClick={() => { setQuery(''); setMember(null); setResults(null); setError(''); navigate('/dashboard/members', { replace: true }); inputRef.current?.focus(); }}
              style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--faint)', display: 'flex', padding: 4 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          )}
        </form>

        {/* Loading */}
        {loading && (
          <div style={{ color: 'var(--muted)', font: '400 14px var(--ui)', padding: '24px 0' }}>Searching…</div>
        )}

        {/* Error */}
        {!loading && error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bad-bg)', color: 'var(--bad-fg)', font: '500 13.5px var(--ui)', padding: '12px 16px', borderRadius: 10, marginBottom: 16 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </div>
        )}

        {/* No-search-endpoint hint */}
        {!loading && showNoIdHint && (
          <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, padding: '16px 20px', font: '400 13.5px var(--ui)', color: 'var(--muted)', marginBottom: 16 }}>
            Name and email search is not yet available. Enter a member ID to find a specific account.
          </div>
        )}

        {/* Empty state — no query, no member */}
        {!loading && !error && !member && results === null && !query && (
          <div style={{ border: '1px dashed var(--border-strong)', borderRadius: 12, padding: '56px 24px', textAlign: 'center', color: 'var(--muted)', font: '400 14px var(--ui)' }}>
            Enter a member ID to view account details.
          </div>
        )}

        {/* Member detail */}
        {!loading && member && bd && (
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
            {/* Back link — only shown when arrived via deep-link or results */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 22px', borderBottom: '1px solid var(--border)', background: 'var(--surface-2)' }}>
              <button onClick={handleBack}
                style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', font: '500 13px var(--ui)', color: 'var(--primary)', padding: 0 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                Back
              </button>
              <Badge bg={bd.bg} fg={bd.fg} label={bd.label} />
            </div>

            {/* Identity header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '22px 22px 18px' }}>
              <Avatar name={member.full_name} size={48} />
              <div style={{ minWidth: 0 }}>
                <div style={{ font: '600 1.1rem var(--ui)', color: 'var(--text)', marginBottom: 3 }}>{member.full_name}</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ font: '400 13px var(--ui)', color: 'var(--muted)', fontVariantNumeric: 'tabular-nums' }}>{member.card_number || '—'}</span>
                  <Badge bg={mtBadge.bg} fg={mtBadge.fg} label={mtBadge.label} />
                </div>
              </div>
            </div>

            {/* Account rows */}
            <div style={{ borderTop: '1px solid var(--border)' }}>
              {[
                { k: 'Email',       v: member.email          || '—' },
                { k: 'Phone',       v: member.phone          || '—' },
                ...(idRow ? [idRow] : []),
              ].map((r, i, arr) => (
                <div key={r.k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '13px 22px', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <span style={{ font: '500 12.5px var(--ui)', color: 'var(--muted)', flexShrink: 0 }}>{r.k}</span>
                  <span style={{ font: '400 13px var(--ui)', color: 'var(--text)', textAlign: 'right', wordBreak: 'break-all' }}>{r.v}</span>
                </div>
              ))}
            </div>

            {/* Status action */}
            <div style={{ padding: '16px 22px', borderTop: '1px solid var(--border)' }}>
              <button onClick={toggleStatus} disabled={toggling}
                style={{
                  width: '100%', borderRadius: 8, padding: '11px 16px', font: '600 13.5px var(--ui)', cursor: toggling ? 'wait' : 'pointer',
                  border: 'none', opacity: toggling ? 0.6 : 1, transition: 'opacity .15s',
                  ...(member.status === 'ACTIVE'
                    ? { background: 'var(--bad-bg)', color: 'var(--bad-fg)' }
                    : { background: 'var(--ok-bg)',  color: 'var(--ok-fg)'  }),
                }}>
                {toggling ? '…' : member.status === 'ACTIVE' ? 'Suspend Account' : 'Reactivate Account'}
              </button>
            </div>
          </div>
        )}
      </main>
    </AppChrome>
  );
}
