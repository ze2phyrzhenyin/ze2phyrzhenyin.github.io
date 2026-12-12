// A small ZIP writer: deflate, fixed date, UTF-8 names, executable scripts. The same input always gives the same bytes.
import {deflateRawSync, crc32} from 'node:zlib';
const DATE = ((2026 - 1980) << 9) | (12 << 5) | 12;
export function zip(entries) {
  const body = [], directory = [];
  let offset = 0;
  for (const [name,data] of entries) {
    const path = Buffer.from(name), packed = deflateRawSync(data,{level:9}), crc = crc32(data);
    const common = Buffer.alloc(26);
    common.writeUInt16LE(20,0); common.writeUInt16LE(0x0800,2); common.writeUInt16LE(8,4); common.writeUInt16LE(0,6); common.writeUInt16LE(DATE,8);
    common.writeUInt32LE(crc,10); common.writeUInt32LE(packed.length,14); common.writeUInt32LE(data.length,18); common.writeUInt16LE(path.length,22);
    const local = Buffer.concat([Buffer.from('PK\x03\x04','latin1'),common,path,packed]);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(((name.endsWith('.sh') ? 0o100755 : 0o100644) << 16) >>> 0,6); tail.writeUInt32LE(offset,10);
    directory.push(Buffer.concat([Buffer.from('PK\x01\x02','latin1'),Buffer.from([20,3]),common,tail,path]));
    body.push(local); offset += local.length;
  }
  const central = Buffer.concat(directory), end = Buffer.alloc(22);
  end.write('PK\x05\x06','latin1'); end.writeUInt16LE(entries.length,8); end.writeUInt16LE(entries.length,10); end.writeUInt32LE(central.length,12); end.writeUInt32LE(offset,16);
  return Buffer.concat([...body,central,end]);
}
