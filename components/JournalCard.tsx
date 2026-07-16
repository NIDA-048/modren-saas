import Image from "next/image";

interface JournalCardProps {
  image: string;
  title: string;
  category: string;
  time: string;
  description: string;
}

export default function JournalCard({
  image,
  title,
  category,
  time,
  description,
}: JournalCardProps) {
  return (
      <div className="space-y-5">
        <Image
          src={image}
          alt={title}
          width={612}
          height={356}
          className="w-full h-[240px] md:h-[320px] lg:h-[356px] object-cover"
        />

        <div className="space-y-5">
          <div className="space-y-2">
            <h3 className="text-[22px] font-semibold tracking-[-0.02em]">
              {title}
            </h3>

            <div className="flex items-center gap-2 text-[14px] text-[#6C6C6C] font-mono">
              <span>{category}</span>
              <span>•</span>
              <span>{time}</span>
            </div>
          </div>

          <p className="text-[20px] leading-[120%] tracking-[-0.04em]">
            {description}
          </p>
        </div>
      </div>

  );
}