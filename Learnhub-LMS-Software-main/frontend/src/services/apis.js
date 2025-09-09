// src/services/apis.js

// VITE_APP_BASE_URL should be just the backend origin (no /api/v1):
//   e.g. http://localhost:5000  or  https://your-backend.onrender.com
const RAW_BASE = import.meta.env.VITE_APP_BASE_URL || "";
const BASE_URL = RAW_BASE.replace(/\/+$/, ""); // trim trailing slash
const API_PREFIX = "/api/v1";

// ---------- AUTH ENDPOINTS ----------
export const endpoints = {
  SENDOTP_API:         `${BASE_URL}${API_PREFIX}/auth/sendotp`,
  SIGNUP_API:          `${BASE_URL}${API_PREFIX}/auth/signup`,
  LOGIN_API:           `${BASE_URL}${API_PREFIX}/auth/login`,
  RESETPASSTOKEN_API:  `${BASE_URL}${API_PREFIX}/auth/reset-password-token`,
  RESETPASSWORD_API:   `${BASE_URL}${API_PREFIX}/auth/reset-password`,
};

// ---------- PROFILE ENDPOINTS ----------
export const profileEndpoints = {
  GET_USER_DETAILS_API:          `${BASE_URL}${API_PREFIX}/profile/getUserDetails`,
  GET_USER_ENROLLED_COURSES_API: `${BASE_URL}${API_PREFIX}/profile/getEnrolledCourses`,
  GET_INSTRUCTOR_DATA_API:       `${BASE_URL}${API_PREFIX}/profile/instructorDashboard`,
};

// ---------- STUDENT / PAYMENTS ENDPOINTS ----------
export const studentEndpoints = {
  COURSE_PAYMENT_API:             `${BASE_URL}${API_PREFIX}/payments/capturePayment`,
  COURSE_VERIFY_API:              `${BASE_URL}${API_PREFIX}/payments/verifyPayment`,
  // Only keep this if your backend actually has this route:
  SEND_PAYMENT_SUCCESS_EMAIL_API: `${BASE_URL}${API_PREFIX}/payments/sendPaymentSuccessEmail`,
};

// ---------- COURSE ENDPOINTS ----------
export const courseEndpoints = {
  GET_ALL_COURSE_API:                    `${BASE_URL}${API_PREFIX}/course/getAllCourses`,
  COURSE_DETAILS_API:                    `${BASE_URL}${API_PREFIX}/course/getCourseDetails`,
  EDIT_COURSE_API:                       `${BASE_URL}${API_PREFIX}/course/editCourse`,
  COURSE_CATEGORIES_API:                 `${BASE_URL}${API_PREFIX}/course/showAllCategories`,
  CREATE_COURSE_API:                     `${BASE_URL}${API_PREFIX}/course/createCourse`,
  CREATE_SECTION_API:                    `${BASE_URL}${API_PREFIX}/course/addSection`,
  CREATE_SUBSECTION_API:                 `${BASE_URL}${API_PREFIX}/course/addSubSection`,
  UPDATE_SECTION_API:                    `${BASE_URL}${API_PREFIX}/course/updateSection`,
  UPDATE_SUBSECTION_API:                 `${BASE_URL}${API_PREFIX}/course/updateSubSection`,
  GET_ALL_INSTRUCTOR_COURSES_API:        `${BASE_URL}${API_PREFIX}/course/getInstructorCourses`,
  DELETE_SECTION_API:                    `${BASE_URL}${API_PREFIX}/course/deleteSection`,
  DELETE_SUBSECTION_API:                 `${BASE_URL}${API_PREFIX}/course/deleteSubSection`,
  DELETE_COURSE_API:                     `${BASE_URL}${API_PREFIX}/course/deleteCourse`,
  GET_FULL_COURSE_DETAILS_AUTHENTICATED: `${BASE_URL}${API_PREFIX}/course/getFullCourseDetails`,
  LECTURE_COMPLETION_API:                `${BASE_URL}${API_PREFIX}/course/updateCourseProgress`,
  CREATE_RATING_API:                     `${BASE_URL}${API_PREFIX}/course/createRating`,
};

// ---------- RATINGS AND REVIEWS ----------
export const ratingsEndpoints = {
  REVIEWS_DETAILS_API: `${BASE_URL}${API_PREFIX}/course/getReviews`,
};

// ---------- CATEGORIES (alias) ----------
export const categories = {
  CATEGORIES_API: `${BASE_URL}${API_PREFIX}/course/showAllCategories`,
};

// ---------- CATALOG PAGE DATA ----------
export const catalogData = {
  CATALOGPAGEDATA_API: `${BASE_URL}${API_PREFIX}/course/getCategoryPageDetails`,
};

// ---------- CONTACT-US (only if this route exists on server) ----------
export const contactusEndpoint = {
  CONTACT_US_API: `${BASE_URL}/reach/contact`,
};

// ---------- SETTINGS PAGE ENDPOINTS (the missing export) ----------
export const settingsEndpoints = {
  UPDATE_DISPLAY_PICTURE_API: `${BASE_URL}${API_PREFIX}/profile/updateUserProfileImage`,
  UPDATE_PROFILE_API:         `${BASE_URL}${API_PREFIX}/profile/updateProfile`,
  CHANGE_PASSWORD_API:        `${BASE_URL}${API_PREFIX}/auth/changepassword`,
  DELETE_PROFILE_API:         `${BASE_URL}${API_PREFIX}/profile/deleteProfile`,
};
