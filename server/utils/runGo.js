import fs from "fs"
import path from "path"
import { exec } from "child_process"
import { fileURLToPath } from "url"
import { dirname } from "path"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const runGo = (code) => {
  return new Promise((resolve, reject) => {
    const tempDir = path.join(__dirname, "..", "temp")
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true })
    }

    // Create unique filenames
    const timestamp = Date.now()
    const goFilename = `main_${timestamp}.go`
    const exeFilename = `main_${timestamp}${process.platform === "win32" ? ".exe" : ""}`
    
    const goFilePath = path.join(tempDir, goFilename)
    const exeFilePath = path.join(tempDir, exeFilename)

    try {
      fs.writeFileSync(goFilePath, code)
    } catch (err) {
      return reject(err)
    }

    // Compile Go code
    const compileCommand = `go build -o "${exeFilePath}" "${goFilePath}"`
    
    exec(compileCommand, (compileErr, _, compileStderr) => {
      if (compileErr || compileStderr) {
        cleanup()
        return resolve({ 
          output: "Compilation Error:\n" + (compileStderr || compileErr.message) 
        })
      }

      // Run compiled executable
      const runCommand = process.platform === "win32" 
        ? `"${exeFilePath}"` 
        : `./"${exeFilePath}"`
      
      exec(runCommand, { timeout: 5000 }, (runErr, stdout, stderr) => {
        cleanup()
        
        if (runErr) {
          return resolve({ 
            output: "Runtime Error:\n" + (stderr || runErr.message) 
          })
        }

        resolve({ output: stdout || stderr })
      })
    })

    // Cleanup temporary files
    const cleanup = () => {
      try {
        if (fs.existsSync(goFilePath)) fs.unlinkSync(goFilePath)
        if (fs.existsSync(exeFilePath)) fs.unlinkSync(exeFilePath)
      } catch (e) {
        console.error("Cleanup error:", e.message)
      }
    }
  })
}

export default runGo