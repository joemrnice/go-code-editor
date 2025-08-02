import { Router } from "express"
import runGo from "../utils/runGo.js"

const router = Router()

router.post("/run-go", async (req, res) => {
  const { code } = req.body

  if (!code || typeof code !== "string" || code.length > 10000) {
    return res.status(400).json({ output: "Invalid or too large code input" })
  }

  try {
    const result = await runGo(code)
    res.json(result)
  } catch (err) {
    res.status(500).json({ output: "Server Error:\n" + err.message })
  }
})

export default router