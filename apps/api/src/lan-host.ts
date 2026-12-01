import { networkInterfaces } from "node:os";

const IGNORED_IFACE =
  /wsl|hyper-?v|virtualbox|vboxnet|\bvbox\b|docker|default switch|loopback/i;

export type LanAddress = {
  name: string;
  address: string;
  internal: boolean;
};

export function pickLanIpv4(ifaces: Record<string, LanAddress[] | undefined>): string | null {
  const candidates: { address: string; rank: number }[] = [];

  for (const [name, addrs] of Object.entries(ifaces)) {
    if (!addrs || IGNORED_IFACE.test(name)) continue;
    for (const addr of addrs) {
      if (addr.internal) continue;
      if (!isPrivateIpv4(addr.address)) continue;
      candidates.push({ address: addr.address, rank: rankPrivate(addr.address) });
    }
  }

  candidates.sort((a, b) => a.rank - b.rank || a.address.localeCompare(b.address));
  return candidates[0]?.address ?? null;
}

export function detectLanIpv4(): string | null {
  const raw = networkInterfaces();
  const mapped: Record<string, LanAddress[] | undefined> = {};
  for (const [name, addrs] of Object.entries(raw)) {
    mapped[name] = addrs
      ?.filter((info) => info.family === "IPv4")
      .map((info) => ({ name, address: info.address, internal: info.internal }));
  }
  return pickLanIpv4(mapped);
}

function isPrivateIpv4(address: string): boolean {
  if (address.includes(":")) return false;
  const parts = address.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => Number.isNaN(part))) return false;
  const [a, b] = parts;
  if (a === 10) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  return false;
}

function rankPrivate(address: string): number {
  if (address.startsWith("192.168.")) return 0;
  if (address.startsWith("10.")) return 1;
  return 2;
}
