trait Report {
    fn summary(&self) -> String;
}

struct Delay {
    ferry: String,
    minutes: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} is {} minutes late", self.ferry, self.minutes)
    }
}

fn print_all<T: Report>(items: &Vec<T>) {
    for item in items {
        println!("- {}", item.summary());
    }
}

fn main() {
    let delays = vec![
        Delay { ferry: String::from("Heron"), minutes: 15 },
        Delay { ferry: String::from("Swan"), minutes: 5 },
    ];
    print_all(&delays);
}
