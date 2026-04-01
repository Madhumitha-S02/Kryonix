type Props = {
  title: string
  description: string
}

export default function Card({ title, description }: Props) {

  return (
    <div className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition">

      <h2 className="text-lg font-semibold text-blue-600 mb-2">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>

    </div>
  )
}