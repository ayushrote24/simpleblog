const imageDataUrl = (file) => {
  if (!file) {
    return "";
  }

  return `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;
};

module.exports = imageDataUrl;
