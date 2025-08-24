import Image from "next/image";

export default function Home() {
  return (
    <>
    <head>
        <title>Swaroop</title>
        <meta name="description" content="Swaroop's developer portfolio is under development. Stay tuned for the launch!" />
      </head>
       <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-r from-black-900 to-black-800 text-white">
      <p className="text-5xl font-bold mb-4">Swaroop.codes</p>
      <p className="text-xl mb-6">In development branch -<br/> main will be merged soon...</p>
      <p className="text-lg text-gray-400">Portfolio under development...</p>
      <div className="mt-8">
        <a
          href="mailto:dev.swaroop.2004@gmail.com"
          className="px-6 py-3 bg-indigo-600 rounded-full shadow-lg hover:bg-indigo-500 transition"
        >
          Contact Me
        </a>
      </div>
    </main>
    </>
  );
}
