type Props = {
  name: string;
  description: string;
};

export default function WorkspaceCard({ name, description }: Props) {
  return (
    <div className="bg-cardbg p-6 rounded-2xl shadow-lg hover:scale-105 transition">
      <h3 className="text-xl font-semibold text-white">{name}</h3>
      <p className="text-gray-400 mt-2">{description}</p>
    </div>
  );
}
