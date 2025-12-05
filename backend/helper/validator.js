import { check } from "express-validator";
export const registerValidator = [
  check("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters long"),

  check("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),

  check("mobile")
    .notEmpty()
    .withMessage("Mobile number is required")
    .isMobilePhone()
    .withMessage("Please enter a valid mobile number"),
  // .matches(/^[6-9]\d{9}$/)
  // .withMessage("Mobile number must be Indian 10 digits long"),

  check("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .bail()
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter")
    .bail()
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter")
    .bail()
    .matches(/\d/)
    .withMessage("Password must contain at least one number")
    .bail()
    .matches(/[!@#$%^&*]/)
    .withMessage("Password must contain at least one special character (!@#$%^&*)"),

  check('role').optional().isIn(['user', 'admin', 'subadmin', 'editor']).withMessage('Invalid role provided')
];

export const loginValidator = [
  check("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),

  check("password")
    .notEmpty()
    .withMessage("Password is required")
];

export const addPermissionValidator = [
  check("permission_name").notEmpty().withMessage("Permission name is required"),
]
export const deletePermissionValidator = [
  check("id").notEmpty().withMessage("Permission id is required"),
]
export const updatePermissionValidator = [
  check("id").notEmpty().withMessage("Permission id is required"),
  check("permission_name").notEmpty().withMessage("Permission name is required"),
]
export const addCategoryValidator = [
  check("name").notEmpty().withMessage("Category name is required"),
]
export const deleteCategoryValidator = [
  check("id").notEmpty().withMessage("Category id is required"),
]
export const updateCategoryValidator = [
  check("id").notEmpty().withMessage("Category id is required"),
  check("name").notEmpty().withMessage("Category name is required"),
]
export const addPostValidator = [
  check("title").notEmpty().withMessage("Post title is required"),
  check("description").notEmpty().withMessage("Post description is required"),
]
export const deletePostValidator = [
  check("id").notEmpty().withMessage("Post id is required"),
]
export const updatePostValidator = [
  check("id").notEmpty().withMessage("Post id is required"),
  check("title").notEmpty().withMessage("Post title is required"),
  check("description").notEmpty().withMessage("Post description is required"),
]
export const storeRoleValidator = [
  check("role_name").notEmpty().withMessage("Role name is required"),
  check("value").notEmpty().withMessage("Role value is required"),
]
export const createUserValidator = [
  check("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters long"),

  check("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email"),

  check("mobile")
    .notEmpty()
    .withMessage("Mobile number is required")
    .isMobilePhone()
    .withMessage("Please enter a valid mobile number"),

  check('role').optional().isIn(['user', 'admin', 'subadmin', 'editor']).withMessage('Invalid role provided')
];

export const updateUserValidator = [
  check("id")
    .notEmpty()
    .withMessage("Id is required"),

  check("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters long"),

  // check("email")
  //   .notEmpty()
  //   .withMessage("Email is required")
  //   .isEmail()
  //   .withMessage("Please provide a valid email"),

  // check("mobile")
  //   .notEmpty()
  //   .withMessage("Mobile number is required")
  //   .isMobilePhone()
  //   .withMessage("Please enter a valid mobile number"),

  check('role').optional().isIn(['user', 'admin', 'subadmin', 'editor']).withMessage('Invalid role provided')
];
export const deleteUserValidator = [
  check("id").notEmpty().withMessage("User id is required"),
]
export const unLikePostValidator = [
  check("user_id").notEmpty().withMessage("User id is required"),
  check("post_id").notEmpty().withMessage("Post id is required"),
]
export const countPostLikeValidator = [
  check("post_id").notEmpty().withMessage("Post id is required"),
]
export const addUpdateRouterPermissionValidator = [
  check("router_endpoint").notEmpty().withMessage("router_endpoint is required"),
  check("permission_id").notEmpty().withMessage("permission_id is required"),
  check("role").notEmpty().withMessage("role is required"),
  check("permissions").notEmpty().withMessage("permissions must be an array").isArray(),
]
export const getRouterPermissionsValidator = [
  check("router_endpoint").notEmpty().withMessage("router_endpoint is required"),
]