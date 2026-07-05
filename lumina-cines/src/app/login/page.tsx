"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function firebaseErrorMessage(code: string) {
  switch (code) {
    case "auth/invalid-email":
      return "El correo ingresado no es válido.";
    case "auth/user-not-found":
    case "auth/invalid-credential":
    case "auth/wrong-password":
      return "Correo o contraseña incorrectos.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Intenta de nuevo más tarde.";
    default:
      return "No se pudo iniciar sesión. Intenta de nuevo.";
  }
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/cuenta");
    } catch (err) {
      const code = (err as { code?: string })?.code ?? "";
      setError(firebaseErrorMessage(code));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-lumina-bg px-5 py-12 text-white">
      <div className="w-full max-w-[380px]">
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-1.5 font-condensed text-[13px] font-semibold uppercase tracking-[.5px] text-white/70 hover:text-lumina-red"
        >
          <span className="ico text-lg">arrow_back</span>
          Volver
        </button>

        <Link
          href="/"
          className="mb-8 flex items-baseline justify-center gap-px no-underline"
        >
          <span className="font-condensed text-xl font-extrabold tracking-[1px] text-white">
            CINE DE ANDRES
          </span>
          <span className="-translate-y-[7px] text-sm text-lumina-red">★</span>
        </Link>

        <Card className="border border-white/[.08] bg-lumina-panel">
          <CardHeader>
            <CardTitle className="font-condensed text-2xl font-bold uppercase tracking-[.5px]">
              Iniciar sesión
            </CardTitle>
            <CardDescription>
              Ingresa a tu cuenta Cine de Andres Club para ver tus puntos y beneficios.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <p className="text-sm text-lumina-red" role="alert">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="mt-1 bg-lumina-red font-condensed text-base font-bold uppercase tracking-[.5px] text-white hover:bg-lumina-red-dark"
              >
                {loading ? "Ingresando..." : "Ingresar"}
              </Button>
            </form>

            <p className="mt-5 text-center text-sm text-[#8a8a8a]">
              ¿No tienes cuenta?{" "}
              <Link href="/registro" className="text-white hover:text-lumina-red">
                Regístrate
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
