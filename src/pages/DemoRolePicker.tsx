import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, Shield, Sparkles, Store } from 'lucide-react';
import BookDLogo from '@/components/BookDLogo';
import { useConsolidatedAuth } from '@/components/ConsolidatedAuthProvider';
import { mockUsers } from '@/mocks/data/users';
import { cn } from '@/lib/utils';

const ROLES = [
  {
    id: 'customer' as const,
    label: 'Customer',
    tagline: 'Planning an event',
    description: 'Browse vendors, request quotes and keep track of every booking.',
    dashboard: '/dashboard',
    icon: Sparkles,
    stub: 'bg-primary text-primary-foreground',
    accent: 'text-primary',
    hover: 'hover:border-primary/50 focus-visible:ring-primary',
  },
  {
    id: 'vendor' as const,
    label: 'Vendor',
    tagline: 'Running an event business',
    description: 'Answer booking requests, manage services and follow your earnings.',
    dashboard: '/vendor-dashboard',
    icon: Store,
    stub: 'bg-secondary text-secondary-foreground',
    accent: 'text-secondary',
    hover: 'hover:border-secondary/50 focus-visible:ring-secondary',
  },
  {
    id: 'admin' as const,
    label: 'Admin',
    tagline: 'Overseeing the marketplace',
    description: 'Manage users, commissions, no-show claims and platform security.',
    dashboard: '/admin-dashboard',
    icon: Shield,
    stub: 'bg-party-purple text-white',
    accent: 'text-party-purple',
    hover: 'hover:border-party-purple/50 focus-visible:ring-party-purple',
  },
] as const;

type RoleId = (typeof ROLES)[number]['id'];

const personaFor = (role: RoleId) => mockUsers.find((u) => u.role === role);

const DemoRolePicker: React.FC = () => {
  const { quickLogin } = useConsolidatedAuth();
  const navigate = useNavigate();
  const [signingInAs, setSigningInAs] = useState<RoleId | null>(null);

  const handlePick = async (role: RoleId, dashboard: string) => {
    setSigningInAs(role);
    try {
      // A stale post-login redirect from ProtectedRoute would send this role to another role's page
      sessionStorage.removeItem('redirectAfterLogin');
      await quickLogin(role);
      navigate(dashboard);
    } finally {
      setSigningInAs(null);
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-party-cream">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-party-coral/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-party-yellow/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-6xl flex-col px-4 py-6 sm:px-8 sm:py-8">
        <header className="flex items-center justify-between gap-3">
          <BookDLogo size="md" />
          <span className="rounded-full border border-primary/20 bg-white/70 px-3 py-1 text-xs font-heading font-semibold uppercase tracking-wider text-primary">
            Demo
          </span>
        </header>

        <main className="flex flex-1 flex-col justify-center py-10 sm:py-12">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Who's coming to the party?
            </h1>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Pick a role and you're in. Each one signs you in with its own demo account.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
            {ROLES.map(({ id, label, tagline, description, dashboard, icon: Icon, stub, accent, hover }) => {
              const persona = personaFor(id);
              const isSigningIn = signingInAs === id;

              return (
                <button
                  key={id}
                  type="button"
                  disabled={signingInAs !== null}
                  onClick={() => void handlePick(id, dashboard)}
                  aria-label={`Sign in as ${label}`}
                  className={cn(
                    'group relative flex w-full overflow-hidden rounded-3xl border-2 border-transparent bg-card text-left shadow-party transition-all duration-200',
                    'hover:-translate-y-1 hover:shadow-party-hover active:translate-y-0 active:scale-[0.99]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-party-cream',
                    'disabled:cursor-wait disabled:hover:translate-y-0',
                    signingInAs !== null && !isSigningIn && 'opacity-50',
                    hover,
                  )}
                >
                  {/* Ticket stub */}
                  <div className={cn('flex w-16 shrink-0 flex-col items-center justify-between py-5 sm:w-20', stub)}>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20">
                      {isSigningIn ? <Loader2 className="h-5 w-5 animate-spin" /> : <Icon className="h-5 w-5" />}
                    </div>
                    <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.25em] opacity-80 [writing-mode:vertical-rl] rotate-180">
                      Admit one
                    </span>
                  </div>

                  {/* Perforation */}
                  <div className="relative w-0 shrink-0 border-l-2 border-dashed border-border">
                    <span className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-party-cream" />
                    <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-party-cream" />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
                    <p className={cn('font-heading text-xs font-semibold uppercase tracking-wider', accent)}>
                      {tagline}
                    </p>
                    <h2 className="mt-1 font-heading text-2xl font-bold text-foreground">{label}</h2>
                    <p className="mt-2 mb-5 text-sm leading-relaxed text-muted-foreground">{description}</p>

                    <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
                      {persona && (
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">You'll be</p>
                          <p className="truncate font-heading text-sm font-semibold text-foreground">{persona.name}</p>
                        </div>
                      )}
                      <span
                        className={cn(
                          'ml-auto flex shrink-0 items-center gap-1 font-heading text-sm font-semibold transition-transform group-hover:translate-x-0.5',
                          accent,
                        )}
                      >
                        {isSigningIn ? 'Opening…' : 'Enter'}
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </main>

        <footer className="pb-[env(safe-area-inset-bottom)] text-center text-xs text-muted-foreground sm:text-left">
          Demo data only. Press{' '}
          <kbd className="rounded border border-border bg-white/70 px-1.5 py-0.5 font-mono text-[10px]">Ctrl+Shift+R</kbd>{' '}
          anytime to reset it.
        </footer>
      </div>
    </div>
  );
};

export default DemoRolePicker;
