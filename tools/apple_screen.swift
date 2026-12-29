// Sample only the central play area, excluding iPad status bars and margins.
import Foundation
import CoreGraphics
import ImageIO

let url = URL(fileURLWithPath: CommandLine.arguments[1]) as CFURL
guard let source = CGImageSourceCreateWithURL(url, nil),
      let image = CGImageSourceCreateImageAtIndex(source, 0, nil),
      let stage = image.cropping(to: CGRect(x: image.width/5, y: image.height/3,
                                            width: image.width*3/5, height: image.height/3)),
      let ctx = CGContext(data: nil, width: 96, height: 48, bitsPerComponent: 8,
                          bytesPerRow: 96*4, space: CGColorSpaceCreateDeviceRGB(),
                          bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue),
      let data = ctx.data else { fatalError("Cannot sample Simulator display") }
ctx.interpolationQuality = .high
ctx.draw(stage, in: CGRect(x: 0, y: 0, width: 96, height: 48))
let bytes = data.assumingMemoryBound(to: UInt8.self)
var colors = Set<Int>()
var colored = 0
for offset in stride(from: 0, to: 96*48*4, by: 4) {
    let r = Int(bytes[offset]), g = Int(bytes[offset+1]), b = Int(bytes[offset+2])
    if max(r,g,b) - min(r,g,b) > 24 { colored += 1 }
    colors.insert((r/16)*256 + (g/16)*16 + (b/16))
}
print(colors.count > 16 && colored > 150 ? "OK" : "Blank or monochrome",
      colors.count, "distinct color bins and", colored, "colored samples")
