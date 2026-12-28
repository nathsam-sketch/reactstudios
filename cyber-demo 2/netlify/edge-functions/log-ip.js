
    console.log(
      `[CLASSROOM DEMO] IP: ${ip} | Approx. location: ${city}, ${country} | Browser: ${browser}`
    );
  }

  return context.next();
};

export const config = {
  path: "/*"
};
