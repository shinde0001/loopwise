use std::fmt;

#[derive(PartialEq, Eq, PartialOrd, Ord)]
struct Sales {
    tickets: u32,
    port: String,
}

impl fmt::Display for Sales {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}: {} tickets", self.port, self.tickets)
    }
}

fn main() {
    let mut day = vec![
        Sales { tickets: 40, port: String::from("Ash Bay") },
        Sales { tickets: 12, port: String::from("Reed Point") },
    ];
    day.sort();
    for s in &day {
        println!("{}", s);
    }
}
