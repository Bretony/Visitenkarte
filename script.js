// https://slider-doispevercelcom.vercel.app/

(function () {
  const downloadBtn = document.getElementById("downloadPngBtn");

  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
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

      // Titlu brand sus
      ctx.fillStyle = "#1565c0";
      ctx.font = "bold 36px 'Segoe UI', sans-serif";
      ctx.fillText("PestePoze", 80, 95);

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
      const slotWidth = rightEdgeX - 10;
      const slotGrad = ctx.createLinearGradient(10, 0, rightEdgeX, 0);
      slotGrad.addColorStop(0, "#ff9800");
      slotGrad.addColorStop(0.45, "#4670ab");
      slotGrad.addColorStop(1, "#0d47a1");
      ctx.fillStyle = slotGrad;
      ctx.beginPath();
      ctx.roundRect(10, 305, slotWidth, 56, [0, 28, 28, 0]);
      ctx.fill();

      ctx.lineWidth = 4;
      ctx.strokeStyle = "#ffa500";
      ctx.beginPath();
      ctx.moveTo(10, 305);
      ctx.lineTo(rightEdgeX - 28, 305);
      ctx.arc(rightEdgeX - 28, 333, 28, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(10, 361);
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

      // Descărcare sigură prin toBlob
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

