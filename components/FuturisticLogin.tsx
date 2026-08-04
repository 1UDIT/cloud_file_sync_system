"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { FormEvent, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";

import {
  Mail,
  Lock,
  Eye,
  ArrowRight,
} from "lucide-react";

import {
  FaCloud,
  FaFolder,
  FaFileAlt,
  FaLock,
  FaImage,
  FaSyncAlt,
} from "react-icons/fa";

function Particles() {
  const ref = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const arr = new Float32Array(3000);

    for (let i = 0; i < 3000; i++) {
      // Deterministic positions keep rendering pure while still scattering particles.
      arr[i] = ((Math.sin(i * 12.9898) * 43758.5453) % 1 - 0.5) * 20;
    }

    return arr;
  }, []);

  useFrame((state) => {
    ref.current.rotation.y =
      state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#4f7cff"
        size={0.03}
        transparent
        opacity={0.7}
      />
    </points>
  );
}

 function OrbitRing() {
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    ringRef.current.rotation.z =
      state.clock.elapsedTime * 0.35;
  });

  return (
    <mesh
      ref={ringRef}
      rotation={[Math.PI / 2, 0, 0]}
      position={[-4, 1.5, 0]}
    >
      <torusGeometry
        args={[1.35, 0.018, 16, 100]}
      />

      <meshBasicMaterial
        color="#4f7cff"
        transparent
        opacity={0.45}
      />
    </mesh>
  );
}
export default function CloudSyncLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/auth/${isRegistering ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      if (isRegistering) {
        setIsRegistering(false);
        setMessage("Account created. Please sign in.");
        return;
      }

      router.push("/admin");
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative h-screen overflow-hidden bg-[#020617]">

      {/* Background */}
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.5} />

        <pointLight
          position={[3, 3, 3]}
          intensity={25}
          color="#4f7cff"
        />

        <Particles />
        <OrbitRing />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.15}
        />
      </Canvas>

      <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" />

      <div className="absolute inset-0 grid lg:grid-cols-2">

        {/* LEFT */}
        <div className="hidden lg:flex flex-col justify-center px-20 text-white">

          {/* Hero */}
          <div className="relative flex items-center justify-center mb-12">

            {/* Glow */}
            <div className="absolute h-[260px] w-[260px] rounded-full bg-blue-500/15 blur-3xl animate-pulse" />

            {/* Cloud */}
            <div className="relative animate-cloudFloat text-[135px] text-blue-400 drop-shadow-[0_0_55px_rgba(59,130,246,.9)]">
              <FaCloud />
            </div>

            {/* Arrow */}
            <div className="absolute text-5xl text-white animate-arrowMove">
              ↕
            </div>

            {/* Icons */}
            <div className="absolute -left-14 top-4 animate-floatSlow rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-3xl text-blue-300">
              <FaFolder />
            </div>

            <div className="absolute -left-6 top-28 animate-floatMedium rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-3xl text-blue-300">
              <FaImage />
            </div>

            <div className="absolute right-[-60px] top-4 animate-floatSlow rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-3xl text-blue-300">
              <FaFileAlt />
            </div>

            <div className="absolute right-[-35px] top-28 animate-floatMedium rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-3xl text-blue-300">
              <FaLock />
            </div>
          </div>

          {/* Heading */}
          <h1 className="animate-fadeUp text-center text-6xl font-bold leading-tight">
            Access. Sync. Secure.
          </h1>

          <p className="animate-fadeUpDelay mt-5 text-center text-xl text-gray-400">
            All your files, across all your devices.
          </p>

          {/* Features */}
          <div className="relative mt-16">

            <div className="absolute left-1/2 top-[-20px] h-[140px] w-[520px] -translate-x-1/2 rounded-full border border-blue-400/20 blur-[2px] animate-orbitRing" />

            <div className="grid grid-cols-3 gap-8 text-center">

              <div className="group transition-all duration-500 hover:-translate-y-2">
                <div className="mb-4 flex justify-center text-2xl text-blue-400 transition group-hover:scale-125">
                  <FaLock />
                </div>

                <h3 className="font-semibold text-xl">
                  Secure & Private
                </h3>

                <p className="mt-2 text-gray-400">
                  Enterprise-grade encryption
                </p>
              </div>

              <div className="group transition-all duration-500 hover:-translate-y-2">
                <div className="mb-4 flex justify-center text-2xl text-blue-400 transition group-hover:scale-125">
                  <FaSyncAlt />
                </div>

                <h3 className="font-semibold text-xl">
                  Sync Everywhere
                </h3>

                <p className="mt-2 text-gray-400">
                  Seamless sync across devices
                </p>
              </div>

              <div className="group transition-all duration-500 hover:-translate-y-2">
                <div className="mb-4 flex justify-center text-2xl text-blue-400 transition group-hover:scale-125">
                  <FaCloud />
                </div>

                <h3 className="font-semibold text-xl">
                  Always Available
                </h3>

                <p className="mt-2 text-gray-400">
                  Access anytime, anywhere
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT LOGIN */}
        <div className="flex items-center justify-center p-8">

          <div className="w-full max-w-md rounded-[38px] border border-white/10 bg-[#090d18]/80 p-10 backdrop-blur-3xl shadow-[0_0_60px_rgba(79,124,255,.12)]">

            <div className="mb-10 text-center">

              <div className="mb-5 flex justify-center text-5xl text-blue-400">
                <FaCloud />
              </div>

              <h2 className="text-5xl font-bold text-white">
                {isRegistering ? "Create account" : "Welcome"}
              </h2>

              <p className="mt-3 text-gray-400">
                {isRegistering ? "Start using your cloud workspace" : "Login to your cloud workspace"}
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>

              <div className="relative">
                <Mail className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="w-full rounded-3xl border border-white/10 bg-black/20 py-5 pl-14 pr-4 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  minLength={isRegistering ? 8 : undefined}
                  required
                  className="w-full rounded-3xl border border-white/10 bg-black/20 py-5 pl-14 pr-14 text-white outline-none transition focus:border-blue-500"
                />

                <Eye className="absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              </div>

              {error && (
                <p className="rounded-xl bg-red-500/15 px-4 py-3 text-center text-sm text-red-300" role="alert">
                  {error}
                </p>
              )}

              {message && (
                <p className="rounded-xl bg-green-500/15 px-4 py-3 text-center text-sm text-green-300" role="status">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-blue-500 to-purple-500 py-5 text-lg font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Please wait..." : isRegistering ? "Create Account" : "Sign In"}
                <ArrowRight className="transition group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsRegistering((value) => !value);
                  setError("");
                  setMessage("");
                }}
                className="w-full text-sm text-blue-300 transition hover:text-blue-200"
              >
                {isRegistering ? "Already have an account? Sign in" : "New here? Create an account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
