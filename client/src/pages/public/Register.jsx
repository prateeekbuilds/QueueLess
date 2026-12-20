import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, ArrowRight, Building, Smartphone } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Alert from '../../components/common/Alert';
import AuthShell from '../../components/layout/AuthShell';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('BUSINESS_ADMIN');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters');
      return;
    }

    setLoading(true);

    try {
      await register({
        name,
        email,
        phone: phone || undefined,
        password,
        role,
      });

      if (role === 'CUSTOMER') {
        navigate('/queue-history');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setErrorMessage(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'BUSINESS_ADMIN', icon: Building, title: 'Business', desc: 'Run queues and staff' },
    { id: 'CUSTOMER', icon: Smartphone, title: 'Customer', desc: 'Track my tokens' },
  ];

  return (
    <AuthShell
      title="Create your account."
      subtitle="Free to start. Your first queue takes about two minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-gray-900 underline decoration-brand-500 decoration-2 underline-offset-4 hover:text-brand-600">
            Sign in
          </Link>
        </>
      }
    >
      {errorMessage && (
        <Alert type="error" onClose={() => setErrorMessage('')} className="mb-5">
          {errorMessage}
        </Alert>
      )}

      <div className="mb-6">
        <span className="block text-sm font-semibold text-gray-800 mb-2">I'm signing up as</span>
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
          {roles.map((r) => {
            const active = role === r.id;
            const Icon = r.icon;
            return (
              <button
                key={r.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setRole(r.id)}
                className={`p-3.5 text-left rounded-xl border-2 flex flex-col gap-1 transition-all ${
                  active
                    ? 'border-gray-900 bg-white shadow-pop-sm -translate-y-0.5'
                    : 'border-gray-200 bg-white/60 hover:border-gray-400'
                }`}
              >
                <span className="flex items-center gap-2 font-bold text-sm text-gray-900">
                  <Icon className={`w-4 h-4 ${active ? 'text-brand-600' : 'text-gray-400'}`} />
                  {r.title}
                </span>
                <span className="text-xs text-gray-500">{r.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          label="Full name"
          type="text"
          icon={User}
          required
          autoComplete="name"
          placeholder="Jane Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          label="Email"
          type="email"
          icon={Mail}
          required
          autoComplete="email"
          placeholder="jane@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="Phone"
          type="tel"
          icon={Phone}
          autoComplete="tel"
          placeholder="Optional"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Password"
            type="password"
            icon={Lock}
            required
            autoComplete="new-password"
            placeholder="8+ characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Input
            label="Confirm"
            type="password"
            icon={Lock}
            required
            autoComplete="new-password"
            placeholder="Repeat it"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <Button type="submit" loading={loading} size="lg" className="w-full !mt-6">
          Create account
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>
    </AuthShell>
  );
}
