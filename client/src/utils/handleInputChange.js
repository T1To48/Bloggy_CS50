const handleInputChange = (e, setData) => {
  const { name, value } = e.target;
  setData((preVal) => ({
    ...preVal,
    [name]: value,
  }));
};

export default handleInputChange;
