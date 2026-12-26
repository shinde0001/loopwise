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

fn main() {
    let mut times = Departures { at: 480, last: 600, every: 45 };
    println!("{:?}", times.next());
    println!("{:?}", times.next());
    println!("{:?}", times.next());
    println!("{:?}", times.next());
    println!("{:?}", times.next());
}
