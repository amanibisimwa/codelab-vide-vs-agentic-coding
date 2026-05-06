import Link from 'next/link';
import { Rocket } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] text-center px-4">
      <div className="w-16 h-16 bg-[#161B22] rounded-full flex items-center justify-center mb-6">
        <Rocket className="text-[#58A6FF]" size={32} />
      </div>
      <h2 className="text-[24px] font-bold text-[#fff] mb-2">Page non trouvée</h2>
      <p className="text-[14px] text-[#C9D1D9] max-w-md mb-8">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link 
        href="/"
        className="px-6 py-3 bg-[#238636] text-white rounded-full font-bold text-[14px] hover:bg-[#2ea043] transition-colors"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
