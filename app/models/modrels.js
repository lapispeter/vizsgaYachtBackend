import { Sequelize, DataTypes, Model } from "sequelize";
import User from "./user.js";
import BerlesModel from "./berles.js";

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite",
  logging: false,
});

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

// ✅ USER: ha class alapú, akkor init kell
if (typeof User.init === "function" && User.prototype instanceof Model) {
  // Ha a User class már tartalmazza az init definíciót BELÜL, akkor itt nem kell semmi extra.
  // DE a legtöbb class-os fájlban külön exportált init szokott lenni.
  // Biztosabb: csak regisztráljuk sequelize-hez, ha a user.js-ben van init.
  db.User = User;
} else {
  // ✅ ha mégis factory-függvény lenne
  db.User = User(sequelize, DataTypes);
}

// ✅ BERLES: a mi berles.js-ünk factory-függvény, így oké
db.Berles = BerlesModel(sequelize, DataTypes);

await sequelize.sync();

export default db;
export const { Berles } = db;
