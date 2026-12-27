import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(bin);
}

window.BerkasKuNativeBackup = async function (fileName, jsonStr) {
  const base64 = utf8ToBase64(jsonStr);
  const res = await Filesystem.writeFile({
    path: fileName,
    data: base64,
    directory: Directory.Cache
  });
  await Share.share({
    title: 'Backup BerkasKu',
    text: 'Simpan atau kirim file backup BerkasKu',
    url: res.uri
  });
};
