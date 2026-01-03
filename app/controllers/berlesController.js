import { Berles } from "../models/modrels.js";
import { Op } from "sequelize";

export default class BerlesController {
  // GET /api/berlesek
  static async index(req, res) {
    try {
      const items = await Berles.findAll({ order: [["id", "DESC"]] });
      return res.json(items);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Szerver hiba." });
    }
  }

  // GET /api/berlesek/:id
  static async show(req, res) {
    try {
      const id = Number(req.params.id);
      const item = await Berles.findByPk(id);

      if (!item) return res.status(404).json({ message: "Bérlés nem található." });

      return res.json(item);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Szerver hiba." });
    }
  }

  // DELETE /api/berlesek/:id
static async destroy(req, res) {
  try {
    const id = Number(req.params.id);

    const item = await Berles.findByPk(id);
    if (!item) {
      return res.status(404).json({ message: "Bérlés nem található." });
    }

    await item.destroy();
    return res.status(204).send(); // siker, nincs tartalom
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Szerver hiba." });
  }
}


    // POST /api/berlesek
  static async store(req, res) {
    try {
      const {
        uid,
        yachtId,
        startDate,
        endDate,
        dailyPrice,
        deposit
      } = req.body;

      // 🌱 1. szabály: kezdőnap >= holnap
      const start = new Date(startDate);
      const tomorrow = new Date();
      tomorrow.setHours(0, 0, 0, 0);
      tomorrow.setDate(tomorrow.getDate() + 1);

      if (start < tomorrow) {
        return res.status(400).json({
          message: "A bérlés kezdőnapja nem lehet korábbi, mint a holnapi nap."
        });
      }

      // 🌱 2-3. szabály: időtartam 5–90 nap
        const end = new Date(endDate);

        // alap ellenőrzés: end legyen start után
        if (end <= start) {
        return res.status(400).json({
            message: "A bérlés zárónapjának későbbinek kell lennie, mint a kezdőnap."
        });
        }

        const msPerDay = 24 * 60 * 60 * 1000;

        // napok száma: start->end közti különbség napokban
        const days = Math.ceil((end - start) / msPerDay);

        if (days < 5) {
        return res.status(400).json({
            message: "A bérlés időtartama legalább 5 nap kell legyen."
        });
        }

        if (days > 90) {
        return res.status(400).json({
            message: "A bérlés időtartama legfeljebb 90 nap lehet."
        });
        }
        // 🌱 4. szabály: yacht időszak átfedés vizsgálat
        const overlap = await Berles.findOne({
        where: {
            yachtId,
            startDate: { [Op.lt]: end },
            endDate: { [Op.gt]: start }
        }
        });


        if (overlap) {
        return res.status(400).json({
            message: "A kiválasztott yacht ebben az időszakban már foglalt."
        });
        }


      const berles = await Berles.create({
        uid,
        yachtId,
        startDate,
        endDate,
        dailyPrice,
        deposit
      });

      return res.status(201).json(berles);

    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Szerver hiba." });
    }
  }
}

