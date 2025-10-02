export const AUTH_API_ROUTES = Object.freeze({
  MAIN: 'auth',
  LOGIN: 'login',
  SIGNUP: 'user/signup',
  VERIFY_OTP: 'api/otp/send-otp',
  RESEND_OTP: 'api/otp/send-otp',
});

export const ADMIN_API_ROUTES = Object.freeze({
  GET_ALL: 'admin/list',
  CREATE: 'admin',
  UPDATE: (id: string) => `admin/${id}`,
});

export const DRIVER_API_ROUTES = Object.freeze({
  ADD_DRIVER: 'driver',
  ADMIN_ALL_DRIVERS: 'driver/admin/all',
  UPDATE_DRIVER_STATUS: (id: string) => `driver/admin/status/${id}`,
});

export const RECORDS_API_ROUTES = Object.freeze({
  MAIN: 'api/records',
  RECORDS_ATTACHMENTS: (id: string) => `api/records/${id}/files`,
});
export const ADMIN_RECORDS_API_ROUTES = Object.freeze({
  MAIN: 'api/admin/assigned',
  UPDATE_STATUS: 'api/admin/update-status',
  RECORDS_UPDATE: (id: string) => `api/records/${id}/metadata`,
  RECORDS_ATTACHMENTS: (id: string) => `api/admin/${id}/files`,
  RECORDS_UPDATE_ATTACHMENTS: (id: string) => `api/records/${id}/attachments`,
  DELETE_ATTACHMENT: (recordId: string, fileId: string) =>
    `api/records/${recordId}/files/${fileId}`,
});

export const TAGS_API_ROUTES = Object.freeze({
  MAIN: 'api/tags',
});

export const FOLDERS_API_ROUTES = Object.freeze({
  FOLDER_ROOT: `api/folders/root`,
  FOLDER_CONTENT: (id: string) => `api/folders/${id}/content`,
  FOLDER_NEW: (id: string) => `api/folders/${id}/subfolders`,
  FOLDER_PUBLIC: (id: string) => `api/folders/${id}/public`,
  FOLDER_SUBFOLDERS: (id: string) => `api/folders/${id}/subfolders`,
  FOLDER_MAIN: (id: string) => `api/folders/${id}`,
  FOLDER_RENAME: (id: string) => `api/folders/${id}/rename`,
  FOLDER_MOVE: (folderId: string, destinationId: string) =>
    `api/folders/${folderId}/move/${destinationId}`,
});

export const FILES_API_ROUTES = Object.freeze({
  FILE_UPLOAD: (id: string) => `api/files/${id}/upload`,
  FILE_MAIN: (id: string) => `api/files/${id}`,
  FILE_RENAME: (id: string) => `api/files/${id}/rename`,
  FILE_MOVE: (folderId: string, destinationId: string) =>
    `api/files/${folderId}/move/${destinationId}`,
});

export const IMAGE_API_ROUTES = Object.freeze({
  GET_SIGNED_URL: (id: string) => `image/${id}`,
});
