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

fn make(closed: bool) -> impl Notice {
    if closed {
        Closed { port: String::from("Ash Bay") }
    } else {
        Delay { minutes: 15 }
    }
}

fn main() {
    println!("{}", make(true).text());
}
