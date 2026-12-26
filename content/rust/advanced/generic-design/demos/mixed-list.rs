trait Notice {
    fn text(&self) -> String;
}

struct Delay {
    minutes: u32,
}

struct Closed {
    port: String,
}

impl Notice for Delay {
    fn text(&self) -> String {
        format!("{} minutes late", self.minutes)
    }
}

impl Notice for Closed {
    fn text(&self) -> String {
        format!("{} is closed", self.port)
    }
}

fn count_chars<N: Notice>(items: &[N]) -> usize {
    items.iter().map(|n| n.text().len()).sum()
}

fn main() {
    let delays = vec![Delay { minutes: 5 }, Delay { minutes: 10 }];
    println!("{}", count_chars(&delays));
    let mixed = vec![Delay { minutes: 5 }, Closed { port: String::from("Ash Bay") }];
    println!("{}", count_chars(&mixed));
}
