"use client";

import { getImagePath } from "@/src/utils";
import Image from "next/image";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { TbPhotoPlus } from "react-icons/tb";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ImageUpload({ image }: { image: string | undefined }) {
  const [previewUrl, setPreviewUrl] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Liberamos la URL temporal de memoria al cambiar de imagen o desmontar
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPreviewUrl("");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleClearSelection = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <>
      <div className="space-y-2">
        <label className="text-slate-800" htmlFor="imageFile">
          Product Image
        </label>

        <div className="relative">
          <label
            htmlFor="imageFile"
            className="relative cursor-pointer hover:opacity-70 transition p-10 border-2 border-dashed border-neutral-300 flex flex-col justify-center items-center gap-4 text-neutral-600 bg-slate-100 rounded-md overflow-hidden"
          >
            <TbPhotoPlus size={50} />
            <p className="text-lg font-semibold">
              {previewUrl ? "Change Image" : "Add Image"}
            </p>

            {previewUrl && (
              <div className="absolute inset-0 w-full h-full bg-slate-100">
                <Image
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 728px"
                  style={{ objectFit: "contain" }}
                  src={previewUrl}
                  alt="Selected product preview"
                />
              </div>
            )}
          </label>

          {previewUrl && (
            <button
              type="button"
              onClick={handleClearSelection}
              aria-label="Remove selected image"
              className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white text-gray-700 rounded-full p-1 shadow cursor-pointer"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>

        <input
          ref={inputRef}
          id="imageFile"
          name="imageFile"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
        />
      </div>

      {image && !previewUrl && (
        <div className="space-y-2">
          <label>Actual image:</label>
          <div className="relative w-full max-w-[16rem] h-56 sm:h-64">
            <Image
              fill
              sizes="256px"
              priority
              src={getImagePath(image)}
              alt="Product Image"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      )}

      <input type="hidden" name="image" value={image || ""} />
    </>
  );
}
