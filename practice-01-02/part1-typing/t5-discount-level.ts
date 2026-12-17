type Level = "bronze" | "silver" | "gold";

function getDiscount(level: Level): number {
  switch (level) {
    case "bronze": return 5;
    case "silver": return 10;
    case "gold": return 20;
    default: {
      const unexpected: never = level;
      throw new Error(`Неизвестный уровень: ${unexpected}`);
    }
  }
}

export { getDiscount };
