// Core converter utility with 30+ conversion categories

interface ConversionFactor {
  name: string
  symbol: string
  toBase: number
}

interface ConverterCategory {
  name: string
  description: string
  icon: string
  units: { [key: string]: ConversionFactor }
}

// 1. Length
export const LENGTH_UNITS: ConverterCategory = {
  name: "Length",
  description: "Convert between meters, feet, miles, and other length units",
  icon: "Ruler",
  units: {
    nm: { name: "Nanometer", symbol: "nm", toBase: 1e-9 },
    um: { name: "Micrometer", symbol: "μm", toBase: 1e-6 },
    mm: { name: "Millimeter", symbol: "mm", toBase: 0.001 },
    cm: { name: "Centimeter", symbol: "cm", toBase: 0.01 },
    dm: { name: "Decimeter", symbol: "dm", toBase: 0.1 },
    m: { name: "Meter", symbol: "m", toBase: 1 },
    km: { name: "Kilometer", symbol: "km", toBase: 1000 },
    in: { name: "Inch", symbol: "in", toBase: 0.0254 },
    ft: { name: "Foot", symbol: "ft", toBase: 0.3048 },
    yd: { name: "Yard", symbol: "yd", toBase: 0.9144 },
    mi: { name: "Mile", symbol: "mi", toBase: 1609.344 },
    nmi: { name: "Nautical Mile", symbol: "nmi", toBase: 1852 },
    ly: { name: "Light Year", symbol: "ly", toBase: 9.461e15 },
  },
}

// 2. Temperature (special handling)
export const TEMPERATURE_UNITS: ConverterCategory = {
  name: "Temperature",
  description: "Convert between Celsius, Fahrenheit, Kelvin, and Rankine",
  icon: "Thermometer",
  units: {
    c: { name: "Celsius", symbol: "°C", toBase: 1 },
    f: { name: "Fahrenheit", symbol: "°F", toBase: 1 },
    k: { name: "Kelvin", symbol: "K", toBase: 1 },
    r: { name: "Rankine", symbol: "°R", toBase: 1 },
  },
}

// 3. Weight/Mass
export const WEIGHT_UNITS: ConverterCategory = {
  name: "Weight & Mass",
  description: "Convert between kilograms, pounds, ounces, and other mass units",
  icon: "Scale",
  units: {
    ug: { name: "Microgram", symbol: "μg", toBase: 1e-6 },
    mg: { name: "Milligram", symbol: "mg", toBase: 0.001 },
    g: { name: "Gram", symbol: "g", toBase: 1 },
    kg: { name: "Kilogram", symbol: "kg", toBase: 1000 },
    t: { name: "Metric Ton", symbol: "t", toBase: 1e6 },
    oz: { name: "Ounce", symbol: "oz", toBase: 28.3495 },
    lb: { name: "Pound", symbol: "lb", toBase: 453.592 },
    st: { name: "Stone", symbol: "st", toBase: 6350.29 },
    ton: { name: "US Ton", symbol: "ton", toBase: 907185 },
    ct: { name: "Carat", symbol: "ct", toBase: 0.2 },
  },
}

// 4. Volume
export const VOLUME_UNITS: ConverterCategory = {
  name: "Volume",
  description: "Convert between liters, gallons, cubic meters, and more",
  icon: "Beaker",
  units: {
    ml: { name: "Milliliter", symbol: "mL", toBase: 0.001 },
    cl: { name: "Centiliter", symbol: "cL", toBase: 0.01 },
    dl: { name: "Deciliter", symbol: "dL", toBase: 0.1 },
    l: { name: "Liter", symbol: "L", toBase: 1 },
    m3: { name: "Cubic Meter", symbol: "m³", toBase: 1000 },
    cm3: { name: "Cubic Centimeter", symbol: "cm³", toBase: 0.001 },
    tsp: { name: "Teaspoon (US)", symbol: "tsp", toBase: 0.00492892 },
    tbsp: { name: "Tablespoon (US)", symbol: "tbsp", toBase: 0.0147868 },
    floz: { name: "Fluid Ounce (US)", symbol: "fl oz", toBase: 0.0295735 },
    cup: { name: "Cup (US)", symbol: "cup", toBase: 0.236588 },
    pt: { name: "Pint (US)", symbol: "pt", toBase: 0.473176 },
    qt: { name: "Quart (US)", symbol: "qt", toBase: 0.946353 },
    gal: { name: "Gallon (US)", symbol: "gal", toBase: 3.78541 },
    impgal: { name: "Imperial Gallon", symbol: "imp gal", toBase: 4.54609 },
  },
}

// 5. Area
export const AREA_UNITS: ConverterCategory = {
  name: "Area",
  description: "Convert between square meters, acres, hectares, and more",
  icon: "Square",
  units: {
    mm2: { name: "Square Millimeter", symbol: "mm²", toBase: 1e-6 },
    cm2: { name: "Square Centimeter", symbol: "cm²", toBase: 1e-4 },
    m2: { name: "Square Meter", symbol: "m²", toBase: 1 },
    km2: { name: "Square Kilometer", symbol: "km²", toBase: 1e6 },
    in2: { name: "Square Inch", symbol: "in²", toBase: 0.00064516 },
    ft2: { name: "Square Foot", symbol: "ft²", toBase: 0.092903 },
    yd2: { name: "Square Yard", symbol: "yd²", toBase: 0.836127 },
    mi2: { name: "Square Mile", symbol: "mi²", toBase: 2.59e6 },
    ha: { name: "Hectare", symbol: "ha", toBase: 10000 },
    ac: { name: "Acre", symbol: "ac", toBase: 4046.86 },
  },
}

// 6. Speed
export const SPEED_UNITS: ConverterCategory = {
  name: "Speed",
  description: "Convert between km/h, mph, m/s, knots, and more",
  icon: "Gauge",
  units: {
    ms: { name: "Meter/Second", symbol: "m/s", toBase: 1 },
    kmh: { name: "Kilometer/Hour", symbol: "km/h", toBase: 0.27778 },
    mph: { name: "Mile/Hour", symbol: "mph", toBase: 0.44704 },
    kn: { name: "Knot", symbol: "kn", toBase: 0.51444 },
    fts: { name: "Foot/Second", symbol: "ft/s", toBase: 0.3048 },
    mach: { name: "Mach (at sea level)", symbol: "Mach", toBase: 343 },
    c: { name: "Speed of Light", symbol: "c", toBase: 299792458 },
  },
}

// 7. Time
export const TIME_UNITS: ConverterCategory = {
  name: "Time",
  description: "Convert between seconds, minutes, hours, days, and more",
  icon: "Clock",
  units: {
    ns: { name: "Nanosecond", symbol: "ns", toBase: 1e-9 },
    us: { name: "Microsecond", symbol: "μs", toBase: 1e-6 },
    ms: { name: "Millisecond", symbol: "ms", toBase: 0.001 },
    s: { name: "Second", symbol: "s", toBase: 1 },
    min: { name: "Minute", symbol: "min", toBase: 60 },
    h: { name: "Hour", symbol: "h", toBase: 3600 },
    d: { name: "Day", symbol: "d", toBase: 86400 },
    wk: { name: "Week", symbol: "wk", toBase: 604800 },
    mo: { name: "Month (30d)", symbol: "mo", toBase: 2592000 },
    yr: { name: "Year (365d)", symbol: "yr", toBase: 31536000 },
    decade: { name: "Decade", symbol: "decade", toBase: 315360000 },
  },
}

// 8. Energy
export const ENERGY_UNITS: ConverterCategory = {
  name: "Energy",
  description: "Convert between joules, calories, BTU, kilowatt-hours",
  icon: "Zap",
  units: {
    j: { name: "Joule", symbol: "J", toBase: 1 },
    kj: { name: "Kilojoule", symbol: "kJ", toBase: 1000 },
    mj: { name: "Megajoule", symbol: "MJ", toBase: 1e6 },
    cal: { name: "Calorie", symbol: "cal", toBase: 4.184 },
    kcal: { name: "Kilocalorie", symbol: "kcal", toBase: 4184 },
    wh: { name: "Watt-hour", symbol: "Wh", toBase: 3600 },
    kwh: { name: "Kilowatt-hour", symbol: "kWh", toBase: 3.6e6 },
    btu: { name: "BTU", symbol: "BTU", toBase: 1055.06 },
    ev: { name: "Electronvolt", symbol: "eV", toBase: 1.602e-19 },
    therm: { name: "Therm", symbol: "therm", toBase: 1.055e8 },
  },
}

// 9. Power
export const POWER_UNITS: ConverterCategory = {
  name: "Power",
  description: "Convert between watts, horsepower, BTU/hour",
  icon: "Power",
  units: {
    mw: { name: "Milliwatt", symbol: "mW", toBase: 0.001 },
    w: { name: "Watt", symbol: "W", toBase: 1 },
    kw: { name: "Kilowatt", symbol: "kW", toBase: 1000 },
    MW: { name: "Megawatt", symbol: "MW", toBase: 1e6 },
    hp: { name: "Horsepower (mech)", symbol: "hp", toBase: 745.7 },
    hpM: { name: "Horsepower (metric)", symbol: "hp(M)", toBase: 735.499 },
    btuh: { name: "BTU/hour", symbol: "BTU/h", toBase: 0.293071 },
    ftlbs: { name: "Foot-pound/second", symbol: "ft·lb/s", toBase: 1.35582 },
  },
}

// 10. Pressure
export const PRESSURE_UNITS: ConverterCategory = {
  name: "Pressure",
  description: "Convert between pascals, bar, psi, atmospheres",
  icon: "ArrowDownUp",
  units: {
    pa: { name: "Pascal", symbol: "Pa", toBase: 1 },
    kpa: { name: "Kilopascal", symbol: "kPa", toBase: 1000 },
    mpa: { name: "Megapascal", symbol: "MPa", toBase: 1e6 },
    bar: { name: "Bar", symbol: "bar", toBase: 100000 },
    mbar: { name: "Millibar", symbol: "mbar", toBase: 100 },
    atm: { name: "Atmosphere", symbol: "atm", toBase: 101325 },
    psi: { name: "Pound/sq inch", symbol: "psi", toBase: 6894.76 },
    torr: { name: "Torr", symbol: "Torr", toBase: 133.322 },
    mmhg: { name: "mm Mercury", symbol: "mmHg", toBase: 133.322 },
    inhg: { name: "inch Mercury", symbol: "inHg", toBase: 3386.39 },
  },
}

// 11. Data Storage
export const DATA_UNITS: ConverterCategory = {
  name: "Data Storage",
  description: "Convert between bytes, kilobytes, megabytes, gigabytes",
  icon: "HardDrive",
  units: {
    bit: { name: "Bit", symbol: "bit", toBase: 0.125 },
    B: { name: "Byte", symbol: "B", toBase: 1 },
    KB: { name: "Kilobyte", symbol: "KB", toBase: 1000 },
    KiB: { name: "Kibibyte", symbol: "KiB", toBase: 1024 },
    MB: { name: "Megabyte", symbol: "MB", toBase: 1e6 },
    MiB: { name: "Mebibyte", symbol: "MiB", toBase: 1048576 },
    GB: { name: "Gigabyte", symbol: "GB", toBase: 1e9 },
    GiB: { name: "Gibibyte", symbol: "GiB", toBase: 1073741824 },
    TB: { name: "Terabyte", symbol: "TB", toBase: 1e12 },
    TiB: { name: "Tebibyte", symbol: "TiB", toBase: 1099511627776 },
    PB: { name: "Petabyte", symbol: "PB", toBase: 1e15 },
  },
}

// 12. Data Transfer Rate
export const DATA_RATE_UNITS: ConverterCategory = {
  name: "Data Transfer",
  description: "Convert between bits/second, bytes/second, and more",
  icon: "Wifi",
  units: {
    bps: { name: "Bit/second", symbol: "bps", toBase: 1 },
    Kbps: { name: "Kilobit/second", symbol: "Kbps", toBase: 1000 },
    Mbps: { name: "Megabit/second", symbol: "Mbps", toBase: 1e6 },
    Gbps: { name: "Gigabit/second", symbol: "Gbps", toBase: 1e9 },
    Bps: { name: "Byte/second", symbol: "B/s", toBase: 8 },
    KBps: { name: "Kilobyte/second", symbol: "KB/s", toBase: 8000 },
    MBps: { name: "Megabyte/second", symbol: "MB/s", toBase: 8e6 },
    GBps: { name: "Gigabyte/second", symbol: "GB/s", toBase: 8e9 },
  },
}

// 13. Angle
export const ANGLE_UNITS: ConverterCategory = {
  name: "Angle",
  description: "Convert between degrees, radians, gradians",
  icon: "Compass",
  units: {
    deg: { name: "Degree", symbol: "°", toBase: 1 },
    rad: { name: "Radian", symbol: "rad", toBase: 57.2958 },
    grad: { name: "Gradian", symbol: "grad", toBase: 0.9 },
    arcmin: { name: "Arc minute", symbol: "'", toBase: 1 / 60 },
    arcsec: { name: "Arc second", symbol: '"', toBase: 1 / 3600 },
    turn: { name: "Turn", symbol: "turn", toBase: 360 },
  },
}

// 14. Frequency
export const FREQUENCY_UNITS: ConverterCategory = {
  name: "Frequency",
  description: "Convert between hertz, kilohertz, megahertz, gigahertz",
  icon: "Radio",
  units: {
    hz: { name: "Hertz", symbol: "Hz", toBase: 1 },
    khz: { name: "Kilohertz", symbol: "kHz", toBase: 1000 },
    mhz: { name: "Megahertz", symbol: "MHz", toBase: 1e6 },
    ghz: { name: "Gigahertz", symbol: "GHz", toBase: 1e9 },
    rpm: { name: "RPM", symbol: "rpm", toBase: 1 / 60 },
  },
}

// 15. Force
export const FORCE_UNITS: ConverterCategory = {
  name: "Force",
  description: "Convert between newtons, pound-force, dynes",
  icon: "Move",
  units: {
    n: { name: "Newton", symbol: "N", toBase: 1 },
    kn: { name: "Kilonewton", symbol: "kN", toBase: 1000 },
    mn: { name: "Meganewton", symbol: "MN", toBase: 1e6 },
    dyn: { name: "Dyne", symbol: "dyn", toBase: 1e-5 },
    lbf: { name: "Pound-force", symbol: "lbf", toBase: 4.44822 },
    kgf: { name: "Kilogram-force", symbol: "kgf", toBase: 9.80665 },
    ozf: { name: "Ounce-force", symbol: "ozf", toBase: 0.278014 },
  },
}

// 16. Torque
export const TORQUE_UNITS: ConverterCategory = {
  name: "Torque",
  description: "Convert between newton-meters, foot-pounds, inch-pounds",
  icon: "RefreshCw",
  units: {
    nm: { name: "Newton-meter", symbol: "N·m", toBase: 1 },
    knm: { name: "Kilonewton-meter", symbol: "kN·m", toBase: 1000 },
    ftlb: { name: "Foot-pound", symbol: "ft·lb", toBase: 1.35582 },
    inlb: { name: "Inch-pound", symbol: "in·lb", toBase: 0.112985 },
    kgfm: { name: "Kilogram-force meter", symbol: "kgf·m", toBase: 9.80665 },
  },
}

// 17. Fuel Economy
export const FUEL_UNITS: ConverterCategory = {
  name: "Fuel Economy",
  description: "Convert between MPG, L/100km, km/L",
  icon: "Fuel",
  units: {
    mpg: { name: "Miles per gallon (US)", symbol: "mpg", toBase: 1 },
    mpgimp: { name: "Miles per gallon (UK)", symbol: "mpg (UK)", toBase: 1.20095 },
    kml: { name: "Kilometers per liter", symbol: "km/L", toBase: 2.35215 },
    l100km: { name: "Liters per 100km", symbol: "L/100km", toBase: -1 }, // Special handling
  },
}

// 18. Density
export const DENSITY_UNITS: ConverterCategory = {
  name: "Density",
  description: "Convert between kg/m³, g/cm³, lb/ft³",
  icon: "Box",
  units: {
    kgm3: { name: "Kilogram/cubic meter", symbol: "kg/m³", toBase: 1 },
    gcm3: { name: "Gram/cubic centimeter", symbol: "g/cm³", toBase: 1000 },
    lbft3: { name: "Pound/cubic foot", symbol: "lb/ft³", toBase: 16.0185 },
    lbin3: { name: "Pound/cubic inch", symbol: "lb/in³", toBase: 27679.9 },
    ozin3: { name: "Ounce/cubic inch", symbol: "oz/in³", toBase: 1729.99 },
  },
}

// 19. Cooking Volume
export const COOKING_UNITS: ConverterCategory = {
  name: "Cooking",
  description: "Common cooking measurement conversions",
  icon: "ChefHat",
  units: {
    drop: { name: "Drop", symbol: "drop", toBase: 0.00005 },
    dash: { name: "Dash", symbol: "dash", toBase: 0.000308 },
    pinch: { name: "Pinch", symbol: "pinch", toBase: 0.000231 },
    tsp: { name: "Teaspoon", symbol: "tsp", toBase: 0.00493 },
    tbsp: { name: "Tablespoon", symbol: "tbsp", toBase: 0.0148 },
    floz: { name: "Fluid ounce", symbol: "fl oz", toBase: 0.0296 },
    cup: { name: "Cup", symbol: "cup", toBase: 0.237 },
    pt: { name: "Pint", symbol: "pt", toBase: 0.473 },
    qt: { name: "Quart", symbol: "qt", toBase: 0.946 },
    gal: { name: "Gallon", symbol: "gal", toBase: 3.785 },
    ml: { name: "Milliliter", symbol: "mL", toBase: 0.001 },
    l: { name: "Liter", symbol: "L", toBase: 1 },
  },
}

// 20. Electric Current
export const CURRENT_UNITS: ConverterCategory = {
  name: "Electric Current",
  description: "Convert between amperes, milliamperes, microamperes",
  icon: "CircuitBoard",
  units: {
    a: { name: "Ampere", symbol: "A", toBase: 1 },
    ma: { name: "Milliampere", symbol: "mA", toBase: 0.001 },
    ua: { name: "Microampere", symbol: "μA", toBase: 1e-6 },
    ka: { name: "Kiloampere", symbol: "kA", toBase: 1000 },
    abA: { name: "Abampere", symbol: "abA", toBase: 10 },
  },
}

// 21. Voltage
export const VOLTAGE_UNITS: ConverterCategory = {
  name: "Voltage",
  description: "Convert between volts, millivolts, kilovolts",
  icon: "BatteryCharging",
  units: {
    v: { name: "Volt", symbol: "V", toBase: 1 },
    mv: { name: "Millivolt", symbol: "mV", toBase: 0.001 },
    uv: { name: "Microvolt", symbol: "μV", toBase: 1e-6 },
    kv: { name: "Kilovolt", symbol: "kV", toBase: 1000 },
    mv2: { name: "Megavolt", symbol: "MV", toBase: 1e6 },
  },
}

// 22. Resistance
export const RESISTANCE_UNITS: ConverterCategory = {
  name: "Resistance",
  description: "Convert between ohms, kilohms, megohms",
  icon: "CircleOff",
  units: {
    ohm: { name: "Ohm", symbol: "Ω", toBase: 1 },
    mohm: { name: "Milliohm", symbol: "mΩ", toBase: 0.001 },
    kohm: { name: "Kilohm", symbol: "kΩ", toBase: 1000 },
    Mohm: { name: "Megohm", symbol: "MΩ", toBase: 1e6 },
  },
}

// 23. Capacitance
export const CAPACITANCE_UNITS: ConverterCategory = {
  name: "Capacitance",
  description: "Convert between farads, microfarads, picofarads",
  icon: "Container",
  units: {
    f: { name: "Farad", symbol: "F", toBase: 1 },
    mf: { name: "Millifarad", symbol: "mF", toBase: 0.001 },
    uf: { name: "Microfarad", symbol: "μF", toBase: 1e-6 },
    nf: { name: "Nanofarad", symbol: "nF", toBase: 1e-9 },
    pf: { name: "Picofarad", symbol: "pF", toBase: 1e-12 },
  },
}

// 24. Inductance
export const INDUCTANCE_UNITS: ConverterCategory = {
  name: "Inductance",
  description: "Convert between henries, millihenries, microhenries",
  icon: "Waves",
  units: {
    h: { name: "Henry", symbol: "H", toBase: 1 },
    mh: { name: "Millihenry", symbol: "mH", toBase: 0.001 },
    uh: { name: "Microhenry", symbol: "μH", toBase: 1e-6 },
    nh: { name: "Nanohenry", symbol: "nH", toBase: 1e-9 },
  },
}

// 25. Luminance
export const LUMINANCE_UNITS: ConverterCategory = {
  name: "Luminance",
  description: "Convert between candela/m², nit, foot-lambert",
  icon: "Lightbulb",
  units: {
    cdm2: { name: "Candela/sq meter", symbol: "cd/m²", toBase: 1 },
    nit: { name: "Nit", symbol: "nit", toBase: 1 },
    sb: { name: "Stilb", symbol: "sb", toBase: 10000 },
    fl: { name: "Foot-lambert", symbol: "fL", toBase: 3.426 },
    l: { name: "Lambert", symbol: "L", toBase: 3183.1 },
  },
}

// 26. Illuminance
export const ILLUMINANCE_UNITS: ConverterCategory = {
  name: "Illuminance",
  description: "Convert between lux, foot-candle, phot",
  icon: "Sun",
  units: {
    lx: { name: "Lux", symbol: "lx", toBase: 1 },
    fc: { name: "Foot-candle", symbol: "fc", toBase: 10.764 },
    ph: { name: "Phot", symbol: "ph", toBase: 10000 },
    klx: { name: "Kilolux", symbol: "klx", toBase: 1000 },
  },
}

// 27. Magnetic Flux
export const MAGNETIC_FLUX_UNITS: ConverterCategory = {
  name: "Magnetic Flux",
  description: "Convert between weber, maxwell, volt-second",
  icon: "Magnet",
  units: {
    wb: { name: "Weber", symbol: "Wb", toBase: 1 },
    mwb: { name: "Milliweber", symbol: "mWb", toBase: 0.001 },
    uwb: { name: "Microweber", symbol: "μWb", toBase: 1e-6 },
    mx: { name: "Maxwell", symbol: "Mx", toBase: 1e-8 },
    vs: { name: "Volt-second", symbol: "V·s", toBase: 1 },
  },
}

// 28. Radioactivity
export const RADIOACTIVITY_UNITS: ConverterCategory = {
  name: "Radioactivity",
  description: "Convert between becquerel, curie, rutherford",
  icon: "Atom",
  units: {
    bq: { name: "Becquerel", symbol: "Bq", toBase: 1 },
    kbq: { name: "Kilobecquerel", symbol: "kBq", toBase: 1000 },
    mbq: { name: "Megabecquerel", symbol: "MBq", toBase: 1e6 },
    gbq: { name: "Gigabecquerel", symbol: "GBq", toBase: 1e9 },
    ci: { name: "Curie", symbol: "Ci", toBase: 3.7e10 },
    rd: { name: "Rutherford", symbol: "Rd", toBase: 1e6 },
  },
}

// 29. Sound Level
export const SOUND_UNITS: ConverterCategory = {
  name: "Sound",
  description: "Convert between bel, decibel, neper",
  icon: "Volume2",
  units: {
    b: { name: "Bel", symbol: "B", toBase: 1 },
    db: { name: "Decibel", symbol: "dB", toBase: 0.1 },
    np: { name: "Neper", symbol: "Np", toBase: 0.8686 },
  },
}

// 30. Typography
export const TYPOGRAPHY_UNITS: ConverterCategory = {
  name: "Typography",
  description: "Convert between points, pixels, ems, rems",
  icon: "Type",
  units: {
    pt: { name: "Point", symbol: "pt", toBase: 1 },
    px: { name: "Pixel", symbol: "px", toBase: 0.75 },
    pc: { name: "Pica", symbol: "pc", toBase: 12 },
    in: { name: "Inch", symbol: "in", toBase: 72 },
    cm: { name: "Centimeter", symbol: "cm", toBase: 28.3465 },
    mm: { name: "Millimeter", symbol: "mm", toBase: 2.83465 },
  },
}

// 31. Shoe Size (special handling)
export const SHOE_UNITS: ConverterCategory = {
  name: "Shoe Size",
  description: "Convert between US, UK, EU shoe sizes",
  icon: "Footprints",
  units: {
    us_m: { name: "US Men's", symbol: "US M", toBase: 1 },
    us_w: { name: "US Women's", symbol: "US W", toBase: 1 },
    uk: { name: "UK", symbol: "UK", toBase: 1 },
    eu: { name: "EU", symbol: "EU", toBase: 1 },
    cm: { name: "Centimeters", symbol: "cm", toBase: 1 },
  },
}

// 32. Number Base
export const NUMBER_BASE_UNITS: ConverterCategory = {
  name: "Number Base",
  description: "Convert between decimal, binary, hexadecimal, octal",
  icon: "Binary",
  units: {
    dec: { name: "Decimal", symbol: "base 10", toBase: 1 },
    bin: { name: "Binary", symbol: "base 2", toBase: 1 },
    hex: { name: "Hexadecimal", symbol: "base 16", toBase: 1 },
    oct: { name: "Octal", symbol: "base 8", toBase: 1 },
  },
}

// Generic converter function for linear conversions
export function convertUnits(value: number, fromUnit: ConversionFactor, toUnit: ConversionFactor): number {
  const baseValue = value * fromUnit.toBase
  return baseValue / toUnit.toBase
}

// Temperature special handler (non-linear)
export function convertTemperature(value: number, fromUnit: string, toUnit: string): number {
  let celsius = value

  // Convert to Celsius first
  switch (fromUnit) {
    case "f":
      celsius = (value - 32) * (5 / 9)
      break
    case "k":
      celsius = value - 273.15
      break
    case "r":
      celsius = (value - 491.67) * (5 / 9)
      break
  }

  // Convert from Celsius to target
  switch (toUnit) {
    case "f":
      return celsius * (9 / 5) + 32
    case "k":
      return celsius + 273.15
    case "r":
      return (celsius + 273.15) * (9 / 5)
    default:
      return celsius
  }
}

// Fuel economy special handler
export function convertFuelEconomy(value: number, fromUnit: string, toUnit: string): number {
  // Convert everything to mpg first
  let mpg = value
  switch (fromUnit) {
    case "mpgimp":
      mpg = value / 1.20095
      break
    case "kml":
      mpg = value * 2.35215
      break
    case "l100km":
      mpg = value > 0 ? 235.215 / value : 0
      break
  }

  // Convert from mpg to target
  switch (toUnit) {
    case "mpgimp":
      return mpg * 1.20095
    case "kml":
      return mpg / 2.35215
    case "l100km":
      return mpg > 0 ? 235.215 / mpg : 0
    default:
      return mpg
  }
}

// Number base converter
export function convertNumberBase(value: string, fromBase: string, toBase: string): string {
  const bases: Record<string, number> = { dec: 10, bin: 2, hex: 16, oct: 8 }
  try {
    const decimal = Number.parseInt(value, bases[fromBase])
    if (isNaN(decimal)) return "Invalid"
    return decimal.toString(bases[toBase]).toUpperCase()
  } catch {
    return "Invalid"
  }
}

// Shoe size converter (approximate)
export function convertShoeSize(value: number, fromUnit: string, toUnit: string): number {
  // Convert to cm first (foot length)
  let cm = value
  switch (fromUnit) {
    case "us_m":
      cm = (value + 23) * 0.847
      break
    case "us_w":
      cm = (value + 21) * 0.847
      break
    case "uk":
      cm = (value + 23) * 0.847
      break
    case "eu":
      cm = (value + 2) / 1.5
      break
  }

  // Convert from cm to target
  switch (toUnit) {
    case "us_m":
      return cm / 0.847 - 23
    case "us_w":
      return cm / 0.847 - 21
    case "uk":
      return cm / 0.847 - 23
    case "eu":
      return cm * 1.5 - 2
    default:
      return cm
  }
}

// Get all converters with search metadata
export const ALL_CONVERTERS = [
  {
    key: "length",
    category: LENGTH_UNITS,
    keywords: ["length", "distance", "meter", "foot", "mile", "inch", "yard", "kilometer"],
  },
  {
    key: "temperature",
    category: TEMPERATURE_UNITS,
    keywords: ["temperature", "celsius", "fahrenheit", "kelvin", "heat", "degrees"],
  },
  {
    key: "weight",
    category: WEIGHT_UNITS,
    keywords: ["weight", "mass", "gram", "pound", "kilogram", "ounce", "stone", "ton"],
  },
  {
    key: "volume",
    category: VOLUME_UNITS,
    keywords: ["volume", "liter", "gallon", "milliliter", "cup", "pint", "quart", "fluid"],
  },
  { key: "area", category: AREA_UNITS, keywords: ["area", "square", "hectare", "acre", "meter", "foot", "yard"] },
  { key: "speed", category: SPEED_UNITS, keywords: ["speed", "velocity", "mph", "kmh", "knot", "mach"] },
  { key: "time", category: TIME_UNITS, keywords: ["time", "second", "hour", "minute", "day", "week", "year", "month"] },
  { key: "energy", category: ENERGY_UNITS, keywords: ["energy", "joule", "calorie", "watt", "btu", "kilowatt"] },
  { key: "power", category: POWER_UNITS, keywords: ["power", "watt", "kilowatt", "horsepower", "hp"] },
  {
    key: "pressure",
    category: PRESSURE_UNITS,
    keywords: ["pressure", "pascal", "bar", "psi", "atmosphere", "torr", "mmhg"],
  },
  {
    key: "data",
    category: DATA_UNITS,
    keywords: ["data", "storage", "byte", "kilobyte", "megabyte", "gigabyte", "terabyte", "bit"],
  },
  {
    key: "datarate",
    category: DATA_RATE_UNITS,
    keywords: ["data", "transfer", "bandwidth", "mbps", "gbps", "download", "speed"],
  },
  { key: "angle", category: ANGLE_UNITS, keywords: ["angle", "degree", "radian", "gradian", "rotation"] },
  { key: "frequency", category: FREQUENCY_UNITS, keywords: ["frequency", "hertz", "megahertz", "gigahertz", "rpm"] },
  { key: "force", category: FORCE_UNITS, keywords: ["force", "newton", "pound", "dyne", "kilogram"] },
  { key: "torque", category: TORQUE_UNITS, keywords: ["torque", "newton", "foot", "pound", "moment"] },
  { key: "fuel", category: FUEL_UNITS, keywords: ["fuel", "economy", "mpg", "liter", "kilometer", "mileage", "gas"] },
  { key: "density", category: DENSITY_UNITS, keywords: ["density", "kilogram", "gram", "pound", "cubic"] },
  {
    key: "cooking",
    category: COOKING_UNITS,
    keywords: ["cooking", "cup", "tablespoon", "teaspoon", "recipe", "baking"],
  },
  { key: "current", category: CURRENT_UNITS, keywords: ["current", "electric", "ampere", "milliamp", "amp"] },
  { key: "voltage", category: VOLTAGE_UNITS, keywords: ["voltage", "volt", "electric", "millivolt", "kilovolt"] },
  { key: "resistance", category: RESISTANCE_UNITS, keywords: ["resistance", "ohm", "kilohm", "megohm", "electric"] },
  {
    key: "capacitance",
    category: CAPACITANCE_UNITS,
    keywords: ["capacitance", "farad", "microfarad", "picofarad", "electric"],
  },
  {
    key: "inductance",
    category: INDUCTANCE_UNITS,
    keywords: ["inductance", "henry", "millihenry", "electric", "coil"],
  },
  { key: "luminance", category: LUMINANCE_UNITS, keywords: ["luminance", "brightness", "candela", "nit", "light"] },
  { key: "illuminance", category: ILLUMINANCE_UNITS, keywords: ["illuminance", "lux", "light", "foot-candle"] },
  { key: "magnetic", category: MAGNETIC_FLUX_UNITS, keywords: ["magnetic", "flux", "weber", "maxwell", "magnet"] },
  {
    key: "radioactivity",
    category: RADIOACTIVITY_UNITS,
    keywords: ["radioactivity", "becquerel", "curie", "radiation", "nuclear"],
  },
  { key: "sound", category: SOUND_UNITS, keywords: ["sound", "decibel", "bel", "audio", "noise", "volume"] },
  {
    key: "typography",
    category: TYPOGRAPHY_UNITS,
    keywords: ["typography", "font", "point", "pixel", "pica", "design"],
  },
  { key: "shoe", category: SHOE_UNITS, keywords: ["shoe", "size", "footwear", "us", "uk", "eu", "european"] },
  {
    key: "numberbase",
    category: NUMBER_BASE_UNITS,
    keywords: ["number", "base", "binary", "hex", "hexadecimal", "octal", "decimal", "programming"],
  },
]

export function searchConverters(query: string) {
  const lowerQuery = query.toLowerCase().trim()
  if (!lowerQuery) return ALL_CONVERTERS

  return ALL_CONVERTERS.filter(
    (converter) =>
      converter.keywords.some(
        (keyword) => keyword.toLowerCase().includes(lowerQuery) || lowerQuery.includes(keyword.toLowerCase()),
      ) || converter.category.name.toLowerCase().includes(lowerQuery),
  )
}

export type { ConversionFactor, ConverterCategory }
