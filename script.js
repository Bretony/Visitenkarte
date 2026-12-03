// // https://slider-doispevercelcom.vercel.app/

// (function () {
//   const downloadBtn = document.getElementById("downloadPngBtn");

//   if (downloadBtn) {
//     downloadBtn.addEventListener("click", () => {
//       const canvas = document.createElement("canvas");
//       const W = 1000;
//       const H = 600;
//       canvas.width = W;
//       canvas.height = H;
//       const ctx = canvas.getContext("2d");

//       // Fundal alb rotunjit
//       ctx.fillStyle = "#ffffff";
//       ctx.beginPath();
//       ctx.roundRect(10, 10, W - 20, H - 20, 40);
//       ctx.fill();

//       // Chenar portocaliu
//       ctx.lineWidth = 10;
//       ctx.strokeStyle = "#ffa500";
//       ctx.stroke();
//   // Sigla
// const poza = new Image();
// poza.src = "icon-512.png"; // Asigură-te că ai pus extensia (.png, .jpg etc.)

// poza.onload = function() {
//   // 1. Poza în stânga (x = 80, y = 10, lățime = 50, înălțime = 50)
//   ctx.drawImage(poza, 80, 10, 50, 50);

//   // 2. Titlu brand în DREAPTA pozei (tot în interiorul onload!)
//   ctx.fillStyle = "#1565c0";
//   ctx.font = "bold 36px 'Segoe UI', sans-serif";
//   ctx.fillText("PestePoze", 145, 48);
// };

//       // Nume
//       ctx.fillStyle = "#0d47a1";
//       ctx.font = "bold 76px 'Segoe UI', sans-serif";
//       ctx.fillText("george", 80, 220);

//       // Email și aliniere
//       ctx.font = "600 28px 'Segoe UI', sans-serif";
//       const emailText = "1georgepopescu@gmail.com";
//       const emailWidth = ctx.measureText(emailText).width;
//       const rightEdgeX = 80 + emailWidth;

//       // Textul portocaliu distribuit
//       ctx.fillStyle = "#e65100";
//       ctx.font = "bold 28px 'Segoe UI', sans-serif";
//       const roleText = "web - photo app & not only";
//       const baseRoleWidth = ctx.measureText(roleText).width;
//       const extraGap = (emailWidth - baseRoleWidth) / (roleText.length - 1);

//       let cursorX = 80;
//       for (let i = 0; i < roleText.length; i++) {
//         const ch = roleText[i];
//         ctx.fillText(ch, cursorX, 275);
//         cursorX += ctx.measureText(ch).width + extraGap;
//       }

//       // Fanta orizontală
//       const slotWidth = rightEdgeX - 10;
//       const slotGrad = ctx.createLinearGradient(10, 0, rightEdgeX, 0);
//       slotGrad.addColorStop(0, "#ff9800");
//       slotGrad.addColorStop(0.45, "#4670ab");
//       slotGrad.addColorStop(1, "#0d47a1");
//       ctx.fillStyle = slotGrad;
//       ctx.beginPath();
//       ctx.roundRect(10, 305, slotWidth, 56, [0, 28, 28, 0]);
//       ctx.fill();

//       ctx.lineWidth = 4;
//       ctx.strokeStyle = "#ffa500";
//       ctx.beginPath();
//       ctx.moveTo(10, 305);
//       ctx.lineTo(rightEdgeX - 28, 305);
//       ctx.arc(rightEdgeX - 28, 333, 28, -Math.PI / 2, Math.PI / 2);
//       ctx.lineTo(10, 361);
//       ctx.stroke();

//       // Email sub fantă
//       ctx.fillStyle = "#1e2711";
//       ctx.font = "600 28px 'Segoe UI', sans-serif";
//       ctx.fillText(emailText, 80, 420);

//       // Subsol
//       ctx.fillStyle = "#546e7a";
//       ctx.font = "bold 24px 'Segoe UI', sans-serif";
//       ctx.fillText("©george  •  Coding2go", 80, 535);

//       // Chenarul QR din dreapta
//       const qrBoxSize = 310;
//       const qrX = W - qrBoxSize - 70;
//       const qrY = 125;

//       ctx.fillStyle = "#ffffff";
//       ctx.strokeStyle = "#1565c0";
//       ctx.lineWidth = 6;
//       ctx.beginPath();
//       ctx.roundRect(qrX - 18, qrY - 18, qrBoxSize + 36, qrBoxSize + 36, 24);
//       ctx.fill();
//       ctx.stroke();

//       // Desenăm QR-ul dacă rulează pe server (http/https)
//       const qrImgEl = document.querySelector(".qr-static-img");
//       if (qrImgEl && qrImgEl.complete && qrImgEl.naturalWidth > 0 && window.location.protocol.startsWith("http")) {
//         ctx.drawImage(qrImgEl, qrX, qrY, qrBoxSize, qrBoxSize);
//       } else {
//         ctx.fillStyle = "#0d47a1";
//         ctx.font = "bold 22px 'Segoe UI', sans-serif";
//         ctx.textAlign = "center";
//         ctx.fillText("Urcă pe Vercel pentru", qrX + qrBoxSize / 2, qrY + qrBoxSize / 2 - 15);
//         ctx.fillText("export PNG cu QR!", qrX + qrBoxSize / 2, qrY + qrBoxSize / 2 + 18);
//       }

//       ctx.fillStyle = "#1565c0";
//       ctx.font = "bold 22px 'Segoe UI', sans-serif";
//       ctx.textAlign = "center";
//       ctx.fillText("Scanează pentru instalare", qrX + qrBoxSize / 2, qrY + qrBoxSize + 55);

//       // Descărcare sigură prin toBlob
//       canvas.toBlob((blob) => {
//         if (!blob) return;
//         const url = URL.createObjectURL(blob);
//         const link = document.createElement("a");
//         link.download = "Carte_Vizita_George_PestePoze.png";
//         link.href = url;
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//         setTimeout(() => URL.revokeObjectURL(url), 1000);
//       }, "image/png");
//     });
//   }
// })();

// https://slider-doispevercelcom.vercel.app/

(function () {
  const downloadBtn = document.getElementById("downloadPngBtn");

  if (downloadBtn) {
    // 1. Am adăugat "async" aici
    downloadBtn.addEventListener("click", async () => {
      const canvas = document.createElement("canvas");
      const W = 1000;
      const H = 600;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      // Fundal alb rotunjit
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(10, 10, W - 20, H - 20, 40);
      ctx.fill();

      // Chenar portocaliu
      ctx.lineWidth = 10;
      ctx.strokeStyle = "#ffa500";
      ctx.stroke();

      // 2. Încărcăm sigla și așteptăm să fie gata înainte de descărcare
              // Funcție ajutătoare care desenează sigla cu umbră gri închis
      const deseneazaSiglaCuUmbra = (imagine) => {
        ctx.save(); // Salvăm setările curente (fără umbră)
        ctx.shadowColor = "rgba(30, 35, 45, 0.55)"; // Gri închis
        ctx.shadowBlur = 12; // Cât de difuză este umbra
        ctx.shadowOffsetX = 3; // Deplasare spre dreapta
        ctx.shadowOffsetY = 4; // Deplasare în jos

        ctx.drawImage(imagine, 80, 55, 52, 52);
        ctx.restore(); // Resetăm umbra ca să nu se aplice și pe textul "PestePoze"
      };

      // 2. Căutăm sigla deja afișată în pagină sau o încărcăm din fișier
            // 2. Sigla cu umbră gri închis
      const siglaExistenta = document.querySelector('img[src*="icon-512"]');

      // Activăm umbra gri închis
      ctx.shadowColor = "rgba(30, 35, 45, 0.55)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 3;
      ctx.shadowOffsetY = 4;

      if (siglaExistenta && siglaExistenta.complete && siglaExistenta.naturalWidth > 0) {
        ctx.drawImage(siglaExistenta, 80, 55, 52, 52);
      } else {
        try {
          const poza = await new Promise((resolve, reject) => {
            const img = new Image();
            if (window.location.protocol.startsWith("http")) {
              img.crossOrigin = "anonymous";
            }
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = "icon-512.png";
          });
          ctx.drawImage(poza, 80, 55, 52, 52);
        } catch (e) {
          console.warn("Sigla nu s-a putut încărca:", e);
        }
      }

      // Dezactivăm umbra imediat ca să nu se pună și pe titlu
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;


      // 3. Titlul brandului în DREAPTA siglei (aliniat cu y = 95 ca în codul tău inițial)
      ctx.fillStyle = "#1565c0";
      ctx.font = "bold 36px 'Segoe UI', sans-serif";
      ctx.fillText("PestePoze", 148, 95);

      // Nume
      ctx.fillStyle = "#0d47a1";
      ctx.font = "bold 76px 'Segoe UI', sans-serif";
      ctx.fillText("george", 80, 220);

      // Email și aliniere
      ctx.font = "600 28px 'Segoe UI', sans-serif";
      const emailText = "1georgepopescu@gmail.com";
      const emailWidth = ctx.measureText(emailText).width;
      const rightEdgeX = 80 + emailWidth;

      // Textul portocaliu distribuit
      ctx.fillStyle = "#e65100";
      ctx.font = "bold 28px 'Segoe UI', sans-serif";
      const roleText = "web - photo app & not only";
      const baseRoleWidth = ctx.measureText(roleText).width;
      const extraGap = (emailWidth - baseRoleWidth) / (roleText.length - 1);

      let cursorX = 80;
      for (let i = 0; i < roleText.length; i++) {
        const ch = roleText[i];
        ctx.fillText(ch, cursorX, 275);
        cursorX += ctx.measureText(ch).width + extraGap;
      }

      // Fanta orizontală
            // Fanta orizontală (identică cu .card-slot-cutout din CSS)
      const slotWidth = rightEdgeX - 10;
      const slotY = 305;
      const slotH = 52; // Proporțional cu height: 32px de pe ecran
      const slotRadius =[0, 16, 16, 0]; // Proporțional cu border-radius: 0 10px 10px 0

      // 1. Gradientul exact din CSS (#5c769a la mijloc)
      const slotGrad = ctx.createLinearGradient(10, 0, rightEdgeX, 0);
      slotGrad.addColorStop(0, "#ff9800");
      slotGrad.addColorStop(0.45, "#5c769a");
      slotGrad.addColorStop(1, "#0d47a1");

      ctx.fillStyle = slotGrad;
      ctx.beginPath();
      ctx.roundRect(10, slotY, slotWidth, slotH, slotRadius);
      ctx.fill();

      // 2. Efectul de umbră interioară (box-shadow: inset)
      ctx.save();
      ctx.clip(); // Limitează umbra strict în interiorul fantei
      const innerShadow = ctx.createLinearGradient(0, slotY, 0, slotY + 14);
      innerShadow.addColorStop(0, "rgba(0, 0, 0, 0.28)");
      innerShadow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = innerShadow;
      ctx.fillRect(10, slotY, slotWidth, 14);
      ctx.restore();

      // 3. Conturul portocaliu (sus, dreapta, jos - fără stânga)
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffa500";
      ctx.beginPath();
      ctx.moveTo(10, slotY);
      ctx.lineTo(rightEdgeX - 16, slotY);
      ctx.arcTo(rightEdgeX, slotY, rightEdgeX, slotY + 16, 16);
      ctx.lineTo(rightEdgeX, slotY + slotH - 16);
      ctx.arcTo(rightEdgeX, slotY + slotH, rightEdgeX - 16, slotY + slotH, 16);
      ctx.lineTo(10, slotY + slotH);
      ctx.stroke();

      // Email sub fantă
      ctx.fillStyle = "#1e2711";
      ctx.font = "600 28px 'Segoe UI', sans-serif";
      ctx.fillText(emailText, 80, 420);

      // Subsol
      ctx.fillStyle = "#546e7a";
      ctx.font = "bold 24px 'Segoe UI', sans-serif";
      ctx.fillText("©george  •  Coding2go", 80, 535);

      // Chenarul QR din dreapta
      const qrBoxSize = 310;
      const qrX = W - qrBoxSize - 70;
      const qrY = 125;

      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#1565c0";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(qrX - 18, qrY - 18, qrBoxSize + 36, qrBoxSize + 36, 24);
      ctx.fill();
      ctx.stroke();

      // Desenăm QR-ul dacă rulează pe server (http/https)
      const qrImgEl = document.querySelector(".qr-static-img");
      if (qrImgEl && qrImgEl.complete && qrImgEl.naturalWidth > 0 && window.location.protocol.startsWith("http")) {
        ctx.drawImage(qrImgEl, qrX, qrY, qrBoxSize, qrBoxSize);
      } else {
        ctx.fillStyle = "#0d47a1";
        ctx.font = "bold 22px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Urcă pe Vercel pentru", qrX + qrBoxSize / 2, qrY + qrBoxSize / 2 - 15);
        ctx.fillText("export PNG cu QR!", qrX + qrBoxSize / 2, qrY + qrBoxSize / 2 + 18);
      }

      ctx.fillStyle = "#1565c0";
      ctx.font = "bold 22px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Scanează pentru instalare", qrX + qrBoxSize / 2, qrY + qrBoxSize + 55);

      // Descărcare sigură prin toBlob (acum se execută DUPĂ ce s-a desenat sigla)
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = "Carte_Vizita_George_PestePoze.png";
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, "image/png");
    });
  }
})();
