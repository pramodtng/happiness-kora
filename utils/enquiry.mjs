const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(formData, tourIds) {
  const read = (name) => {
    const value = formData.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const name = read("name");
  const email = read("email");
  const tour = read("tour");
  const message = read("message");
  const counts = Object.fromEntries(
    [
      ["nights", 3, 16],
      ["adults", 1, 20],
      ["childrenCount", 0, 20],
    ].map(([field, min, max]) => {
      const value = read(field);
      const count = Number(value);
      return [
        field,
        /^\d+$/.test(value) && count >= min && count <= max ? count : null,
      ];
    }),
  );

  if (read("website"))
    return { error: "Please check your details and try again." };
  if (!name || name.length > 100)
    return { error: "Enter a name of up to 100 characters." };
  if (email.length > 254 || !emailPattern.test(email))
    return { error: "Enter a valid email address." };
  if (tour && !tourIds.includes(tour))
    return { error: "Choose a tour from the list." };
  if (Object.values(counts).includes(null))
    return { error: "Check the duration and number of travelers." };
  if (message.length > 1500)
    return { error: "Keep your message to 1,500 characters or less." };

  return { data: { name, email, tour, message, ...counts } };
}
