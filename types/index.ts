export interface User {
  id: string;
  googleId: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface FileItem {
  _id: string;
  owner: User | string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  storageType: "local" | "s3";
  path?: string;
  s3Key?: string;
  sharedWith: User[];
  createdAt: string;
  updatedAt: string;
}

export interface UploadResponse {
  success: boolean;
  data: FileItem;
}

export interface FilesResponse {
  success: boolean;
  data: FileItem[];
}

export interface FileResponse {
  success: boolean;
  data: FileItem;
}

export interface DownloadUrlResponse {
  success: boolean;
  data: {
    url: string;
  };
}

export interface ErrorResponse {
  error: string;
}
