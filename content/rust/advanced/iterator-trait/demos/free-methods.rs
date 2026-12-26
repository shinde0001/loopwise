struct Departures {
    minute: u32,
    end: u32,
}

impl Iterator for Departures {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.minute >= self.end {
            return None;
        }
        let now = self.minute;
        self.minute += 30;
        Some(now)
    }
}

fn main() {
    let all = Departures { minute: 480, end: 600 };
    let late: Vec<String> = all
        .filter(|m| *m >= 510)
        .map(|m| format!("{:02}:{:02}", m / 60, m % 60))
        .collect();
    println!("{:?}", late);
    let count = Departures { minute: 0, end: 90 }.count();
    println!("{}", count);
}
