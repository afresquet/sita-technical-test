const getLicensePlate = require("./license-plate");

describe("getLicensePlate", () => {
  it("calculates a license plate", () => {
    expect(getLicensePlate(0)).toEqual("000000");
    expect(getLicensePlate(1)).toEqual("000001");
    expect(getLicensePlate(999999)).toEqual("999999");
    expect(getLicensePlate(1000000)).toEqual("00000A");
    expect(getLicensePlate(1000026)).toEqual("00001A");
    expect(getLicensePlate(501363134)).toEqual("ZZZZZY");
    expect(getLicensePlate(501363135)).toEqual("ZZZZZZ");
  });
});
