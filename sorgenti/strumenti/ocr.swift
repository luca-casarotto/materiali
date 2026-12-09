import Foundation
import Vision
import AppKit
// Uso: swift ocr.swift <immagine.png>  -> stampa il testo riconosciuto (italiano)
let path = CommandLine.arguments[1]
guard let img = NSImage(contentsOfFile: path),
      let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { exit(1) }
let req = VNRecognizeTextRequest()
req.recognitionLevel = .accurate
req.recognitionLanguages = ["it-IT", "en-US"]
req.usesLanguageCorrection = true
let h = VNImageRequestHandler(cgImage: cg, options: [:])
try h.perform([req])
let obs = (req.results ?? []).sorted { a, b in
  let ay = a.boundingBox.midY, by = b.boundingBox.midY
  if abs(ay - by) > 0.008 { return ay > by }
  return a.boundingBox.minX < b.boundingBox.minX
}
for o in obs { if let t = o.topCandidates(1).first { print(t.string) } }
