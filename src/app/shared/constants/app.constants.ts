import { INavTabs } from '../interfaces/navtabs.interface';
import { AUTH_API_ROUTES } from './api-routes';
import {
  HOME_PAGE_UI_ROUTES,
  MAIN_APP_UI_ROUTES,
  MY_FILES_UI_ROUTES,
} from './ui-routes';

export const MAX_NAME_LENGTH = 40;
export const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;
export const MIN_PASSWORD_LENGTH = 8;
export const DEFAULT_API_ERROR = 'Error while making request';
export const ACCESS_TOKEN = 'token';
export const AUTH_USER = 'user';
export const ROOT_FOLDER = 'root_folder';
export const CURRENT_FOLDER = 'current_folder';
export const PREVIOUS_FOLDER = 'previous_folder';
export const FOLDER_HISTORY = 'folder_history';
export const USER_ROLE = 'user_role';
export const COMPANY_NAME = 'company_name';
export const TOAST_DELAY = 5000;
export const MAX_FILES_SELECTION_LIMIT = 80;
export const DATE_FORMAT = 'd MMM, yyyy';

export const HTTP_ERRORS = Object.freeze({
  400: 'Bad Request',
  401: 'Un-Authorized',
  403: 'Forbidden',
  404: 'Not Found',
  409: 'Conflict',
  500: 'Internal Server Error',
});

export const TOAST_HEADERS = Object.freeze({
  SUCCESS: 'success',
  WARN: 'warn',
  ERROR: 'error',
});

export const MODAL_ACTIONS = Object.freeze({
  CONFIRM: 'confirm',
  CLOSE: 'close',
});

export const RESPONSE_CODES = Object.freeze({
  LOGIN_SUCCESS: 1003,
  SIGNUP_SUCCESS: 1001,
});

export const USER_ROLES = Object.freeze({
  USER: 'USER',
  ADMIN_ONE: 'ADMIN_LEVEL_1',
  ADMIN_TWO: 'ADMIN_LEVEL_2',
});

export const FILES_TYPES = Object.freeze({
  SUBFOLDER: 'subfolder',
  FILE: 'file',
});

export const RECORD_TYPES = Object.freeze({
  INVOICE: 'inv',
  REGISTRATION_DOCUMENTS: 'reg-doc',
});

export const RECORD_TYPES_BE = Object.freeze({
  INVOICE: 'INVOICE',
  REGISTRATION_DOCUMENTS: 'REGISTRATION_DOCUMENTS',
});

export const RECORD_KEY_TYPES: { [key: string]: string } = Object.freeze({
  inv: 'INVOICE',
  'reg-doc': 'REGISTRATION_DOCUMENTS',
});

export const RECORD_STATUSES_LABELS: { [key: string]: string } = Object.freeze({
  PENDING_APPROVAL: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  NEEDS_CORRECTION: 'Revision',

  APPROVED_LEVEL_1: 'Lv.1 Approved',
  REJECTED_LEVEL_1: 'Lv.1 Rejected',
  NEEDS_CORRECTION_LEVEL_1: 'Lv.1 Revision',

  APPROVED_LEVEL_2: 'Approved',
  REJECTED_LEVEL_2: 'Lv.2 Rejected',
  NEEDS_CORRECTION_LEVEL_2: 'Lv.2 Revision',
});

export const RECORD_STATUSES_BE = Object.freeze({
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  NEEDS_CORRECTION: 'NEEDS_CORRECTION',

  APPROVED_LEVEL_1: 'APPROVED_LEVEL_1',
  REJECTED_LEVEL_1: 'REJECTED_LEVEL_1',
  NEEDS_CORRECTION_LEVEL_1: 'NEEDS_CORRECTION_LEVEL_1',

  APPROVED_LEVEL_2: 'APPROVED_LEVEL_2',
  REJECTED_LEVEL_2: 'REJECTED_LEVEL_2',
  NEEDS_CORRECTION_LEVEL_2: 'NEEDS_CORRECTION_LEVEL_2',
});

export const NON_TOKEN_ROUTES = [
  `/${AUTH_API_ROUTES.MAIN}/${AUTH_API_ROUTES.LOGIN}`,
  `/${AUTH_API_ROUTES.MAIN}/${AUTH_API_ROUTES.SIGNUP}`,
];

export const BROKER_NAV_LIST: INavTabs[] = [
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Smart Restroom',
    filter: 'all',
    apiKey: '',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'IAQ Demo',
    filter: 'pending',
    apiKey: 'PENDING_APPROVAL',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'UC300-Ryan',
    filter: 'approved',
    apiKey: 'APPROVED',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Smart Agriculture',
    filter: 'rejected',
    apiKey: 'REJECTED',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Energy Management',
    filter: 'revision',
    apiKey: 'NEEDS_CORRECTION',
  },
];

export const ADMIN_ONE_NAV_LIST: INavTabs[] = [
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'All',
    filter: 'all',
    apiKey: '',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Pending',
    filter: 'pending',
    apiKey: 'PENDING_APPROVAL',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Approved',
    filter: 'approved',
    apiKey: 'APPROVED_LEVEL_1',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Rejected',
    filter: 'rejected',
    apiKey: 'REJECTED_LEVEL_1',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Revision',
    filter: 'revision',
    apiKey: 'NEEDS_CORRECTION_LEVEL_1',
  },
];

export const ADMIN_TWO_NAV_LIST: INavTabs[] = [
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'All',
    filter: 'all',
    apiKey: '',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Approved',
    filter: 'approved',
    apiKey: 'APPROVED_LEVEL_2',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Rejected',
    filter: 'rejected',
    apiKey: 'REJECTED_LEVEL_2',
  },
  {
    link: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    label: 'Revision',
    filter: 'revision',
    apiKey: 'NEEDS_CORRECTION_LEVEL_2',
  },
];
