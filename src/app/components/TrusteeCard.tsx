interface TrusteeCardProps {
  name: string;
  role: string;
  description: string;
}

export function TrusteeCard({ name, role, description }: TrusteeCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D4A017] to-[#C14F1A] flex items-center justify-center text-white text-2xl">
          {name.charAt(0)}
        </div>
        <div>
          <h3 className=" font-semibold text-[#4A2F1F]">{name}</h3>
          <p className="text-[#C14F1A] text-sm">{role}</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
