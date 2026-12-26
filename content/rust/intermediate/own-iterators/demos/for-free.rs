struct Departures {
    at: u32,
    last: u32,
    every: u32,
}

impl Iterator for Departures {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.at > self.last {
            return None;
        }
        let now = self.at;
        self.at += self.every;
        Some(now)
    }
}

impl Departures {
    fn new(first: u32, last: u32, every: u32) -> Departures {
        Departures { at: first, last, every }
    }
}

fn clock(m: u32) -> String {
    format!("{:02}:{:02}", m / 60, m % 60)
}

fn main() {
    let board: Vec<String> = Departures::new(480, 720, 60).map(clock).collect();
    println!("{:?}", board);
    let after_ten = Departures::new(480, 720, 45).filter(|t| *t > 600).count();
    println!("After ten: {}", after_ten);
    let third = Departures::new(480, 720, 30).nth(2);
    println!("{:?}", third.map(clock));
}
