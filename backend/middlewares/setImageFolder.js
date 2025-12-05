export const setImageFolder = (folder_name) => {
  return (req, res, next) => {
    req.uploadFolder = folder_name;
    next();
  };
};