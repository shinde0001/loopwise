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
    let times = Departures { at: 480, last: 600, every: 45 };
    for t in times {
        println!("{:02}:{:02}", t / 60, t % 60);
    }
    let morning = Departures { at: 480, last: 600, every: 45 };
    println!("{} departures", morning.count());
}
