"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CuentaPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-lumina-bg text-white">
        <p className="font-condensed text-lg uppercase tracking-[.5px] text-white/70">
          Cargando...
        </p>
      </div>
    );
  }

  const initial = (user.displayName?.[0] ?? user.email?.[0] ?? "?").toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-lumina-bg text-white">
      <header className="border-b border-white/[.06] px-5 py-4">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between">
          <Link href="/" className="flex items-baseline gap-px no-underline">
            <span className="font-condensed text-base font-extrabold tracking-[1px] text-white">
              CINE DE ANDRES
            </span>
            <span className="-translate-y-[6px] text-xs text-lumina-red">★</span>
          </Link>
          <Link
            href="/"
            className="font-condensed text-[13px] font-semibold uppercase tracking-[.5px] text-white/80 hover:text-lumina-red"
          >
            Volver al inicio
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[560px] flex-1 px-5 py-12">
        <h1 className="mb-6 font-condensed text-3xl font-extrabold uppercase tracking-[.5px]">
          Mi cuenta
        </h1>

        <Card className="border border-white/[.08] bg-lumina-panel">
          <CardHeader className="flex-row items-center gap-4">
            <Avatar size="lg">
              <AvatarFallback className="bg-lumina-purple font-condensed text-lg font-bold text-white">
                {initial}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">
                {user.displayName || "Socio Cine de Andres"}
              </CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Separator className="mb-4" />
            <div className="flex flex-col gap-3 text-sm text-[#b5b5b5]">
              <div className="flex items-center justify-between">
                <span>Puntos Cine de Andres Club</span>
                <span className="font-condensed font-bold text-lumina-yellow">0 pts</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Miembro desde</span>
                <span className="text-white">
                  {user.metadata.creationTime
                    ? new Date(user.metadata.creationTime).toLocaleDateString("es-PE")
                    : "—"}
                </span>
              </div>
            </div>

            <Button
              onClick={() => logout()}
              variant="outline"
              className="mt-6 w-full font-condensed font-bold uppercase tracking-[.5px]"
            >
              Cerrar sesión
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
