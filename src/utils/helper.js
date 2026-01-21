var nameList = [
  "Anusha",
  "Rajani",
  "Anjali",
  "Neeraj",
  "Anusha",
  "Satvik",
  "Arihant",
  "Vishal",
  "Sneha",
  "Shreya",
  "Isha",
  "Nisha",
  "Sakshi",
  "Payal",
  "Komal",
  "Divya",
  "Swati",
  "Megha",
  "Simran",
  "Kiran",
  "Sunita",
  "Vishwesh",
  "Varsha",
  "Anusha",
  "Kiran",
  "Aarav",
  "Riya",
  "Aditya",
  "Priya",
  "Anusha",
  "Arjun",
  "Anusha",
  "Kavya",
  "Anusha",
  "Anjali",
  "Kiran",
  "Neeraj",
  "Vishal",
  "Rahul",
  "Shreya",
  "Rohan",
  "Isha",
  "Rajani",
  "Satvik",
  "Varsha",
  "Arihant",
  "Vishwesh",
  "Aman",
  "Pooja",
  "Anusha",
  "Yash",
  "Sneha",
  "Anusha",
  "Anjali",
  "Neeraj",
  "Kiran",
  "Vishal",
  "Kunal",
  "Sakshi",
  "Ritik",
  "Divya",
  "Rajani",
  "Satvik",
  "Varsha",
  "Arihant",
  "Vishwesh",
  "Ayush",
  "Swati",
  "Mohit",
  "Payal",
  "Anusha",
  "Anjali",
  "Neeraj",
  "Kiran",
  "Vishal"
];


export function generateRandomName() {
  return nameList[Math.floor(Math.random() * nameList.length)];
}

export function makeRandomMessage(length) {
  let result = "";
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

export const findPrime = (num) => {
  let i,
    primes = [2, 3],
    n = 5;
  const isPrime = (n) => {
    let i = 1,
      p = primes[i],
      limit = Math.ceil(Math.sqrt(n));
    while (p <= limit) {
      if (n % p === 0) {
        return false;
      }
      i += 1;
      p = primes[i];
    }
    return true;
  };
  for (i = 2; i <= num; i += 1) {
    while (!isPrime(n)) {
      n += 2;
    }
    primes.push(n);
    n += 2;
  }
  return primes[num - 1];
};