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

const schema = z.object({
  username: z.string().min(1, 'Requerido'),
  password: z.string().min(1, 'Requerido'),
});

type FormValues = z.infer<typeof schema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    try {
      await login(data);
      navigate('/mapa');
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail || 'Credenciales incorrectas. Intenta nuevamente.');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-crema-50">
      <div className="flex flex-1">
        {/* Illustration */}
        <div className="hidden flex-1 flex-col items-center justify-center bg-gradient-to-br from-terracota-500 to-terracota-600 p-12 lg:flex">
          <svg viewBox="0 0 320 280" className="w-72" aria-hidden="true">
            <ellipse cx="160" cy="250" rx="100" ry="16" fill="white" opacity="0.2" />
            <circle cx="160" cy="120" r="70" fill="white" opacity="0.15" />
            <circle cx="160" cy="110" r="50" fill="white" opacity="0.2" />
            <ellipse cx="160" cy="140" rx="35" ry="30" fill="white" opacity="0.9" />
            <circle cx="145" cy="115" r="12" fill="white" opacity="0.9" />
            <circle cx="175" cy="115" r="12" fill="white" opacity="0.9" />
            <circle cx="130" cy="130" r="10" fill="white" opacity="0.9" />
            <circle cx="190" cy="130" r="10" fill="white" opacity="0.9" />
          </svg>
          <h2 className="mt-8 text-2xl font-extrabold text-white">Bienvenido de vuelta</h2>
          <p className="mt-2 text-center text-sm text-white/80">
            Tu comunidad para mascotas perdidas te espera
          </p>
        </div>

        {/* Form */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
          <div className="w-full max-w-sm">
            <Link to="/" className="mb-8 block text-center text-2xl font-extrabold text-terracota-500">
              Sanos y Salvos 🐾
            </Link>

            <h1 className="mb-6 text-2xl font-extrabold text-carbon">Iniciar sesión</h1>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <div>
                <label htmlFor="username" className="label">Usuario</label>
                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  className="input"
                  placeholder="tu_usuario"
                  {...register('username')}
                />
                {errors.username && (
                  <p className="mt-1 text-xs text-red-600">{errors.username.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="label">Contraseña</label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPw ? 'text' : 'password'}
                    autoComplete="current-password"
                    className="input pr-10"
                    placeholder="••••••••"
                    {...register('password')}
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
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary mt-2 w-full">
                {isSubmitting ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : null}
                Ingresar
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              ¿Sin cuenta?{' '}
              <Link to="/register" className="font-bold text-terracota-500 hover:underline">
                Crear cuenta →
              </Link>
            </p>
          </div>
        </div>
      </div>

      <AppFooter />
    </div>
  );
}
