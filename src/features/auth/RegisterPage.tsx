import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/auth/useAuth';
import { parseProblemDetails } from '@/lib/parseProblemDetails';
import toast from 'react-hot-toast';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { AppFooter } from '@/components/Layout/AppFooter';
import { useCreateUserProfile } from '@/features/user-profile/hooks/useUserProfile';

const accountSchema = z
  .object({
    username: z
      .string()
      .min(3, 'Mínimo 3 caracteres')
      .max(30, 'Máximo 30 caracteres')
      .regex(/^[a-zA-Z0-9_]+$/, 'Solo letras, números y guiones bajos'),
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
    confirmPassword: z.string().min(1, 'Requerido'),
    rut: z
      .string()
      .regex(/^\d{1,2}\.\d{3}\.\d{3}-[\dKk]$/, 'RUT inválido. Formato: 12.345.678-9'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

const profileSchema = z.object({
  firstName: z.string().min(1, 'Requerido').max(100),
  lastName: z.string().min(1, 'Requerido').max(100),
  address: z.string().max(255).optional(),
  phoneNumber: z.string().max(30).optional(),
});

type AccountValues = z.infer<typeof accountSchema>;
type ProfileValues = z.infer<typeof profileSchema>;

export function RegisterPage() {
  const { register: registerUser } = useAuth();
  const { mutateAsync: createProfile } = useCreateUserProfile();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  const accountForm = useForm<AccountValues>({ resolver: zodResolver(accountSchema) });
  const profileForm = useForm<ProfileValues>({ resolver: zodResolver(profileSchema) });

  const onSubmitAccount = async (data: AccountValues) => {
    try {
      const { confirmPassword: _ignored, ...payload } = data;
      await registerUser(payload);
      setStep(2);
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail || 'No se pudo crear la cuenta. Intenta con otro usuario.');
    }
  };

  const onSubmitProfile = async (data: ProfileValues) => {
    try {
      await createProfile(data);
      toast.success('¡Bienvenido a Sanos y Salvos! 🐾');
      navigate('/mapa');
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail || 'No se pudo guardar el perfil.');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-crema-50">
      <div className="flex flex-1">
        {/* Illustration */}
        <div className="hidden flex-1 flex-col items-center justify-center bg-gradient-to-br from-verde-400 to-verde-600 p-12 lg:flex">
          <svg viewBox="0 0 320 280" className="w-72" aria-hidden="true">
            <ellipse cx="160" cy="250" rx="100" ry="16" fill="white" opacity="0.2" />
            <circle cx="160" cy="120" r="70" fill="white" opacity="0.15" />
            <ellipse cx="160" cy="155" rx="45" ry="38" fill="white" opacity="0.9" />
            <circle cx="160" cy="100" r="32" fill="white" opacity="0.9" />
            <polygon points="138,78 128,55 150,72" fill="white" opacity="0.9" />
            <polygon points="182,78 192,55 170,72" fill="white" opacity="0.9" />
            <ellipse cx="150" cy="98" rx="6" ry="7" fill="#5C8D89" />
            <ellipse cx="170" cy="98" rx="6" ry="7" fill="#5C8D89" />
            <ellipse cx="150" cy="100" rx="2.5" ry="5" fill="#2C3E50" />
            <ellipse cx="170" cy="100" rx="2.5" ry="5" fill="#2C3E50" />
            <polygon points="160,110 155,116 165,116" fill="#C8553D" />
            <path d="M200 180 Q240 150 230 110" stroke="white" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.9" />
            <polygon points="95,55 115,35 135,55" fill="white" opacity="0.7" />
            <rect x="100" y="55" width="30" height="22" rx="2" fill="white" opacity="0.7" />
          </svg>
          <h2 className="mt-8 text-2xl font-extrabold text-white">¡Únete a la comunidad!</h2>
          <p className="mt-2 text-center text-sm text-white/80">
            Miles de mascotas esperan ser reunidas con sus familias
          </p>
        </div>

        {/* Form panel */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
          <div className="w-full max-w-sm">
            <Link to="/" className="mb-8 block text-center text-2xl font-extrabold text-terracota-500">
              Sanos y Salvos 🐾
            </Link>

            {/* Step progress bar */}
            <div className="mb-6 flex items-center gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-terracota-500" />
              <div className={`h-1.5 flex-1 rounded-full transition-colors ${step === 2 ? 'bg-terracota-500' : 'bg-gray-200'}`} />
            </div>

            {step === 1 ? (
              <>
                <h1 className="mb-1 text-2xl font-extrabold text-carbon">Crear cuenta</h1>
                <p className="mb-6 text-sm text-gray-400">Paso 1 de 2 — Datos de acceso</p>

                <form onSubmit={accountForm.handleSubmit(onSubmitAccount)} noValidate className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="username" className="label">Usuario</label>
                    <input
                      id="username"
                      type="text"
                      autoComplete="username"
                      className="input"
                      placeholder="mi_usuario"
                      {...accountForm.register('username')}
                    />
                    {accountForm.formState.errors.username && (
                      <p className="mt-1 text-xs text-red-600">{accountForm.formState.errors.username.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="label">Email</label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      className="input"
                      placeholder="correo@ejemplo.cl"
                      {...accountForm.register('email')}
                    />
                    {accountForm.formState.errors.email && (
                      <p className="mt-1 text-xs text-red-600">{accountForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rut" className="label">RUT</label>
                    <input
                      id="rut"
                      type="text"
                      className="input"
                      placeholder="12.345.678-9"
                      {...accountForm.register('rut')}
                    />
                    {accountForm.formState.errors.rut && (
                      <p className="mt-1 text-xs text-red-600">{accountForm.formState.errors.rut.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="password" className="label">Contraseña</label>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPw ? 'text' : 'password'}
                        autoComplete="new-password"
                        className="input pr-10"
                        placeholder="mínimo 6 caracteres"
                        {...accountForm.register('password')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((v) => !v)}
                        aria-label={showPw ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-carbon"
                      >
                        {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {accountForm.formState.errors.password && (
                      <p className="mt-1 text-xs text-red-600">{accountForm.formState.errors.password.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="label">Repetir contraseña</label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={showConfirmPw ? 'text' : 'password'}
                        autoComplete="new-password"
                        className="input pr-10"
                        placeholder="repite tu contraseña"
                        {...accountForm.register('confirmPassword')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPw((v) => !v)}
                        aria-label={showConfirmPw ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-carbon"
                      >
                        {showConfirmPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {accountForm.formState.errors.confirmPassword && (
                      <p className="mt-1 text-xs text-red-600">{accountForm.formState.errors.confirmPassword.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={accountForm.formState.isSubmitting}
                    className="btn-primary mt-2 w-full"
                  >
                    {accountForm.formState.isSubmitting ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : null}
                    Continuar
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                  ¿Ya tienes cuenta?{' '}
                  <Link to="/login" className="font-bold text-terracota-500 hover:underline">
                    Iniciar sesión →
                  </Link>
                </p>
              </>
            ) : (
              <>
                <h1 className="mb-1 text-2xl font-extrabold text-carbon">Tu perfil</h1>
                <p className="mb-6 text-sm text-gray-400">Paso 2 de 2 — Datos personales</p>

                <form onSubmit={profileForm.handleSubmit(onSubmitProfile)} noValidate className="flex flex-col gap-4">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label htmlFor="firstName" className="label">Nombre</label>
                      <input
                        id="firstName"
                        type="text"
                        className="input"
                        placeholder="Ej: Juan"
                        {...profileForm.register('firstName')}
                      />
                      {profileForm.formState.errors.firstName && (
                        <p className="mt-1 text-xs text-red-600">{profileForm.formState.errors.firstName.message}</p>
                      )}
                    </div>
                    <div className="flex-1">
                      <label htmlFor="lastName" className="label">Apellido</label>
                      <input
                        id="lastName"
                        type="text"
                        className="input"
                        placeholder="Ej: Pérez"
                        {...profileForm.register('lastName')}
                      />
                      {profileForm.formState.errors.lastName && (
                        <p className="mt-1 text-xs text-red-600">{profileForm.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="address" className="label">Dirección <span className="text-gray-400 font-normal">(opcional)</span></label>
                    <input
                      id="address"
                      type="text"
                      className="input"
                      placeholder="Ej: Av. Providencia 1234"
                      {...profileForm.register('address')}
                    />
                  </div>

                  <div>
                    <label htmlFor="phoneNumber" className="label">Teléfono <span className="text-gray-400 font-normal">(opcional)</span></label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      className="input"
                      placeholder="Ej: +56 9 1234 5678"
                      {...profileForm.register('phoneNumber')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={profileForm.formState.isSubmitting}
                    className="btn-primary mt-2 w-full"
                  >
                    {profileForm.formState.isSubmitting ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : null}
                    Finalizar registro
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <AppFooter />
    </div>
  );
}
