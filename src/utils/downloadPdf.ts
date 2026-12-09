function isValidPdfBytes(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 20000) return false;
  const header = new Uint8Array(buffer, 0, 5);
  return (
    header[0] === 0x25 && // %
    header[1] === 0x50 && // P
    header[2] === 0x44 && // D
    header[3] === 0x46 && // F
    header[4] === 0x2d // -
  );
}

async function fetchVerifiedPdfBlob(url: string): Promise<Blob | null> {
  try {
    const response = await fetch(url, {
      cache: 'no-store',
      credentials: 'same-origin',
    });
    if (!response.ok) return null;
    const buffer = await response.arrayBuffer();
    if (!isValidPdfBytes(buffer)) return null;
    return new Blob([buffer], { type: 'application/pdf' });
  } catch {
    return null;
  }
}

export async function downloadVerifiedPdf(
  primaryUrl: string,
  fallbackUrl: string,
  filename: string
): Promise<void> {
  const blob =
    (await fetchVerifiedPdfBlob(primaryUrl)) ??
    (await fetchVerifiedPdfBlob(fallbackUrl));

  if (blob) {
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
    return;
  }

  const fallbackLink = document.createElement('a');
  fallbackLink.href = fallbackUrl;
  fallbackLink.download = filename;
  fallbackLink.rel = 'noopener';
  document.body.appendChild(fallbackLink);
  fallbackLink.click();
  fallbackLink.remove();
}
