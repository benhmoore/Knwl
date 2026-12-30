var Knwl = require('../knwl');
var knwl = new Knwl();


describe("times", function () {
  it("should detect hour", function () {
    knwl.init(" 12:54 AM, ");
    var output = knwl.get("times")[0];
    expect(output.hour).toBe("12");
  });

  it("should detect minute", function () {
    knwl.init(" 12:54 AM, ");
    var output = knwl.get("times")[0];
    expect(output.minute).toBe("54");
  });

  it("should detect AM period", function () {
    knwl.init(" 12:54 AM, ");
    var output = knwl.get("times")[0];
    expect(output.daynight).toBe("AM");
  });

  it("should detect PM period", function () {
    knwl.init(" 12:54 pm, ");
    var output = knwl.get("times")[0];
    expect(output.daynight).toBe("PM");
  });

  it("should detect hour without minute", function () {
    knwl.init(" 12am, ");
    var output = knwl.get("times")[0];
    expect(output.hour).toBe(12);
  });

  it("should detect hour with more times", function () {
    knwl.init(" 12:35 AM and 11:54 pm ");
    var outputs = knwl.get("times");
    expect(outputs[0].hour).toBe("12");
    expect(outputs[1].hour).toBe("11");
  });

  it("should detect meridiem without space for full am/pm", function () {
    knwl.init("Meet at 5:30pm and 7:15am");
    var outputs = knwl.get("times");
    expect(outputs.length).toBe(2);
    expect(outputs[0].hour).toBe("5");
    expect(outputs[0].minute).toBe("30");
    expect(outputs[0].daynight).toBe("PM");
    expect(outputs[1].hour).toBe("7");
    expect(outputs[1].minute).toBe("15");
    expect(outputs[1].daynight).toBe("AM");
  });

  it("should detect single-letter a/p meridiem without space", function () {
    knwl.init("Meet at 1:23a, 12:32p, 3a, and 5p");
    var outputs = knwl.get("times");
    expect(outputs.length).toBe(4);
    expect(outputs[0].hour).toBe("1");
    expect(outputs[0].minute).toBe("23");
    expect(outputs[0].daynight).toBe("AM");
    expect(outputs[1].hour).toBe("12");
    expect(outputs[1].minute).toBe("32");
    expect(outputs[1].daynight).toBe("PM");
    expect(outputs[2].hour).toBe(3);
    expect(outputs[2].minute).toBe("00");
    expect(outputs[2].daynight).toBe("AM");
    expect(outputs[3].hour).toBe(5);
    expect(outputs[3].minute).toBe("00");
    expect(outputs[3].daynight).toBe("PM");
  });

  it("should not match non-meridiem suffixes", function () {
    knwl.init("12:30amp 5apples 12:a");
    var outputs = knwl.get("times");
    expect(outputs.length).toBe(0);
  });

});
