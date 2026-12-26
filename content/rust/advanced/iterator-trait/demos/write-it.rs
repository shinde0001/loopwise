struct Departures {
    minute: u32,
    end: u32,
}

impl Iterator for Departures {
    type Item = String;

    fn next(&mut self) -> Option<String> {
        if self.minute >= self.end {
            return None;
        }
        let text = format!("{:02}:{:02}", self.minute / 60, self.minute % 60);
        self.minute += 45;
        Some(text)
    }
}

fn main() {
    for time in (Departures { minute: 420, end: 600 }) {
        println!("{}", time);
    }
    let first_two: Vec<String> = Departures { minute: 420, end: 600 }.take(2).collect();
    println!("{:?}", first_two);
}
