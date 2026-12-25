// certificate-file.js = draws a certificate and turns it into a PDF.
// Everything happens in the browser, so no name is sent anywhere.
window.MB = window.MB || {};

(() => {
  const WIDTH = 2000;   // about A4 on its side, sharp enough to print
  const HEIGHT = 1414;
  const FOUNDER = "Adrian Lopez";

  const loadPicture = (address) => new Promise((resolve) => {
    const picture = new Image();
    picture.onload = () => resolve(picture);
    picture.onerror = () => resolve(null); // then the certificate is drawn without a logo
    picture.src = address;
  });

  const longDate = (time) => new Date(time).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });

  // ---------- DRAWING ----------
  const draw = async (certificate) => {
    // The letters must be loaded first, otherwise the browser draws with a different type
    await Promise.all([
      document.fonts.load('120px "Great Vibes"', FOUNDER), document.fonts.load("700 80px Archivo", certificate.name), document.fonts.load("400 40px Archivo", "Mountain")
    ]).catch(() => { /* the replacement letters are used */ });
    const logo = await loadPicture(MB.logoData);

    const canvas = MB.el("canvas", { width: WIDTH, height: HEIGHT });
    const pen = canvas.getContext("2d");
    const middle = WIDTH / 2;
    const plain = "Archivo, 'Segoe UI', sans-serif";

    // Writes one line. If it's too wide, the letters get smaller until it fits.
    const write = (text, y, { size, weight = 400, color = "#0a0a0a", x = middle, align = "center", max = 1640, family = plain }) => {
      let fit = size;
      do { pen.font = `${weight} ${fit}px ${family}`; fit -= 2; } while (pen.measureText(text).width > max && fit > 16);
      pen.fillStyle = color;
      pen.textAlign = align;
      pen.fillText(text, x, y);
    };
    const line = (x1, x2, y, width = 2, color = "#0a0a0a") => { pen.fillStyle = color; pen.fillRect(x1, y, x2 - x1, width); };

    pen.fillStyle = "#ffffff";
    pen.fillRect(0, 0, WIDTH, HEIGHT);
    // A black frame, and a second sheet peeking out below, like the panels on the site
    pen.strokeStyle = "#0a0a0a";
    pen.lineWidth = 6;
    pen.strokeRect(60, 60, WIDTH - 120, HEIGHT - 134);
    pen.lineWidth = 2;
    pen.strokeRect(78, 78, WIDTH - 156, HEIGHT - 170);
    line(72, WIDTH - 72, HEIGHT - 60, 4);

    if (logo) pen.drawImage(logo, middle - 80, 116, 160, 160);
    write("Mountain Builders Academy", 334, { size: 40, weight: 700 });
    write("Certificate of Completion", 444, { size: 84, weight: 760 });
    write("This certifies that", 528, { size: 34, color: "#55555c" });
    write(certificate.name, 636, { size: 92, weight: 700 });
    line(middle - 420, middle + 420, 668);
    write(certificate.level ? `has completed all lessons and the level project of ${certificate.course}` : "has completed all lessons, exercises and projects of the course", 734, { size: 34, color: "#55555c" });
    write(certificate.level || certificate.course, 814, { size: 60, weight: 700 });

    // The skills, as many on a line as fit
    pen.font = `400 30px ${plain}`;
    const lines = [""];
    for (const skill of certificate.skills) {
      const longer = lines[lines.length - 1] ? `${lines[lines.length - 1]}  ·  ${skill}` : skill;
      if (pen.measureText(longer).width <= 1500) lines[lines.length - 1] = longer;
      else lines.push(skill);
    }
    lines.slice(0, 4).forEach((words, i) => write(words, 884 + i * 44, { size: 30 }));

    // Date on the left, the founder in the middle, the number on the right
    const base = 1150;
    write(longDate(certificate.at), base - 14, { size: 34, weight: 600, x: 390, max: 460 });
    line(170, 610, base);
    write("Date of completion", base + 42, { size: 27, color: "#55555c", x: 390 });
    write(FOUNDER, base - 22, { size: 104, family: "'Great Vibes', 'Segoe Script', 'Snell Roundhand', cursive", max: 620 });
    line(middle - 310, middle + 310, base);
    write(FOUNDER, base + 42, { size: 30, weight: 700 });
    write("Founder, Mountain Builders", base + 82, { size: 27, color: "#55555c" });
    write(certificate.id, base - 14, { size: 34, weight: 600, x: WIDTH - 390, max: 460 });
    line(WIDTH - 610, WIDTH - 170, base);
    write("Certificate number", base + 42, { size: 27, color: "#55555c", x: WIDTH - 390 });

    write("This certificate shows that a course was completed. It is not an accredited professional qualification.", 1292, { size: 23, color: "#55555c" });
    return canvas;
  };

  // ---------- THE PDF ----------
  // A PDF is a list of numbered objects, then a table that says at which byte each one starts.
  // Ours has five: the catalog, the page list, one page, the picture, and "draw the picture here".
  const toPdf = async (canvas) => {
    const picture = new Uint8Array(await (await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.93))).arrayBuffer());
    const [wide, high] = [841.89, 595.28]; // A4 on its side, in points (72 points = 1 inch)
    const letters = new TextEncoder();
    const pieces = [];
    const starts = [];
    let position = 0;
    const put = (piece) => {
      const bytes = typeof piece === "string" ? letters.encode(piece) : piece;
      pieces.push(bytes);
      position += bytes.length;
    };
    const object = (...content) => {
      starts.push(position);
      put(`${starts.length} 0 obj\n`);
      content.forEach(put);
      put("\nendobj\n");
    };
    const drawing = `q ${wide} 0 0 ${high} 0 0 cm /Picture Do Q`;
    put("%PDF-1.4\n");
    object("<< /Type /Catalog /Pages 2 0 R >>");
    object("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    object(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wide} ${high}] /Resources << /XObject << /Picture 4 0 R >> >> /Contents 5 0 R >>`);
    object(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${picture.length} >>\nstream\n`, picture, "\nendstream");
    object(`<< /Length ${drawing.length} >>\nstream\n${drawing}\nendstream`);
    const table = position;
    put(`xref\n0 ${starts.length + 1}\n0000000000 65535 f \n${starts.map((start) => `${String(start).padStart(10, "0")} 00000 n \n`).join("")}`);
    put(`trailer\n<< /Size ${starts.length + 1} /Root 1 0 R >>\nstartxref\n${table}\n%%EOF\n`);
    return new Blob(pieces, { type: "application/pdf" });
  };

  MB.certificateFile = {
    draw, toPdf, longDate,
    async download(certificate) {
      MB.download(`certificate-${certificate.id}.pdf`, await toPdf(await draw(certificate)));
    }
  };
})();
