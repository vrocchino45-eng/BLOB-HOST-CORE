export const freshSeries = () => ({
  "id": "fl-i01-series",
  "source": {
    "id": "reference-source",
    "socket": "feed",
    "potential": 6,
    "quantity": 10,
    "energy": 60
  },
  "receiver": {
    "id": "reference-receiver",
    "socket": "sink",
    "potential": 2,
    "quantityCapacity": 12,
    "energyCapacity": 24
  },
  "elements": [
    {
      "id": "specimen-a",
      "input": "a-in",
      "output": "a-out",
      "length": 2,
      "area": 1,
      "conductivity": 4
    },
    {
      "id": "specimen-b",
      "input": "b-in",
      "output": "b-out",
      "length": 2,
      "area": 1,
      "conductivity": 1
    }
  ],
  "interfaces": [
    {
      "from": "feed",
      "to": "a-in",
      "resistance": 0.5
    },
    {
      "from": "a-out",
      "to": "b-in",
      "resistance": 0.5
    },
    {
      "from": "b-out",
      "to": "sink",
      "resistance": 0.5
    }
  ]
});
export const connected = [true, true, true];
