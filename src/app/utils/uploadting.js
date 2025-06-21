import {
  generateReactHelpers,
  generateUploadButton,
  generateUploadDropzone,
} from "@uploadthing/react";

import { ourFileRouter, OurFileRouter } from "@/app/api/uploadthing/core";

export const UploadButton = generateUploadButton(OurFileRouter);
export const UploadDropzone = generateUploadDropzone(OurFileRouter);
export const { useUploadThing, uploadFiles } =
  generateReactHelpers(ourFileRouter);
