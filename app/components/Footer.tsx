export default function Footer() {
  return (
    <footer className="mt-32 py-10 text-center text-slate-400">
      <p>© {new Date().getFullYear()} NIS2 Guardian. All rights reserved.</p>
      <p className="mt-2 text-sm">
        Helping Swedish companies achieve cybersecurity resilience.
      </p>
    </footer>
  );
}
