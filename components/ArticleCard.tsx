import Image from "next/image";

interface ArticleCardProps {
  image: string;
  title: string;
  text: string;
}

export default function ArticleCard({
  image,
  title,
  text,
}: ArticleCardProps) {
  return (
    <div className="group">

      <div className="overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={500}
          height={300}
          className="w-full aspect-[4/3] object-cover"
        />
      </div>


      <div className="mt-6">

        <h3 className="text-xl font-semibold mb-3">
          {title}
        </h3>


        <p className="text-gray-400 text-sm mb-4">
          Insights
        </p>


        <p className="text-gray-600 leading-7">
          {text}
        </p>

      </div>

    </div>
  );
}