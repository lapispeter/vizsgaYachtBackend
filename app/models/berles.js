export default (sequelize, DataTypes) => {
  const Berles = sequelize.define(
    "berles",
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

      uid: { type: DataTypes.INTEGER, allowNull: false },
      yachtId: { type: DataTypes.INTEGER, allowNull: false },

      startDate: { type: DataTypes.DATE, allowNull: false },
      endDate: { type: DataTypes.DATE, allowNull: false },

      dailyPrice: { type: DataTypes.INTEGER, allowNull: false },
      deposit: { type: DataTypes.INTEGER, allowNull: false },

      // ✅ NOT MAPPED megfelelője: nem kerül DB-be, csak számoljuk
      totalPrice: {
        type: DataTypes.VIRTUAL,
        get() {
          const start = new Date(this.startDate);
          const end = new Date(this.endDate);

          // napok száma (éjféltől éjfélig logika) – egyszerű, megbízható
          const msPerDay = 24 * 60 * 60 * 1000;
          const days = Math.ceil((end - start) / msPerDay);

          const daily = Number(this.dailyPrice ?? 0);
          return days * daily;
        },
      },
    },
    {
      tableName: "berlesek",
      timestamps: false,
    }
  );

  return Berles;
};
