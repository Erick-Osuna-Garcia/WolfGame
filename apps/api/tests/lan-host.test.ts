import { describe, expect, it } from "vitest";
import { pickLanIpv4, type LanAddress } from "../src/lan-host";

function ifaces(entries: Record<string, Array<Partial<LanAddress>>>): Record<string, LanAddress[]> {
  return Object.fromEntries(
    Object.entries(entries).map(([name, addrs]) => [
      name,
      addrs.map((addr) => ({
        name,
        address: addr.address ?? "",
        internal: addr.internal ?? false,
      })),
    ]),
  );
}

describe("pickLanIpv4", () => {
  it("prefers a 192.168 address on Wi-Fi over WSL", () => {
    const ip = pickLanIpv4(
      ifaces({
        "vEthernet (WSL)": [{ address: "172.22.192.1" }],
        "Wi-Fi": [{ address: "192.168.1.24" }],
      }),
    );
    expect(ip).toBe("192.168.1.24");
  });

  it("prefers 192.168 over 10 on real adapters", () => {
    const ip = pickLanIpv4(
      ifaces({
        Ethernet: [{ address: "10.0.0.12" }],
        "Wi-Fi": [{ address: "192.168.0.15" }],
      }),
    );
    expect(ip).toBe("192.168.0.15");
  });

  it("ignores Hyper-V default switch even when it is 192.168", () => {
    const ip = pickLanIpv4(
      ifaces({
        "vEthernet (Default Switch)": [{ address: "192.168.137.1" }],
        Ethernet: [{ address: "10.8.0.4" }],
      }),
    );
    expect(ip).toBe("10.8.0.4");
  });

  it("ignores VirtualBox host-only adapters", () => {
    const ip = pickLanIpv4(
      ifaces({
        "VirtualBox Host-Only Network": [{ address: "192.168.56.1" }],
        "Wi-Fi": [{ address: "10.1.2.3" }],
      }),
    );
    expect(ip).toBe("10.1.2.3");
  });

  it("returns null when only loopback and virtual adapters exist", () => {
    const ip = pickLanIpv4(
      ifaces({
        Loopback: [{ address: "127.0.0.1", internal: true }],
        "vEthernet (WSL)": [{ address: "172.22.192.1" }],
        "Hyper-V Virtual Ethernet Adapter": [{ address: "192.168.80.1" }],
      }),
    );
    expect(ip).toBeNull();
  });

  it("skips public and link-local addresses", () => {
    const ip = pickLanIpv4(
      ifaces({
        Ethernet: [{ address: "8.8.8.8" }, { address: "169.254.1.1" }, { address: "192.168.4.9" }],
      }),
    );
    expect(ip).toBe("192.168.4.9");
  });
});
