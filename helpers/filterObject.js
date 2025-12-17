const filterObject = function (obj, ...notAllowedFields) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (!notAllowedFields.includes(key)) acc[key] = value;

    return acc;
  }, {});
};

export default filterObject;
