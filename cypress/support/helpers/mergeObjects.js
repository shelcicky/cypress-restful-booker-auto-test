export const mergeObjects = (firstObject = {}, secondObject = {}) => {
  return {
      ...firstObject,
      ...secondObject
    }
}