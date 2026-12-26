import Image from "next/image";
import cryptoSharkWEBP from "@/assets/webp/crypto-shark-loader.webp";

export default function CryptoSharkLoader() {
  return (
    <div
      role="status"
      className="flex min-h-screen items-center justify-center"
    >
      <Image
        src={cryptoSharkWEBP}
        alt="Loading ..."
        width={200}
        height={200}
        loading="eager"
        unoptimized
      />
    </div>
  );
}
