const format = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "2022-04-26" to "26 April 2022". */
export const longDate = (iso: string) => format.format(new Date(`${iso}T00:00:00Z`));
