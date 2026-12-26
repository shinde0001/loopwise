trait Report {
    fn summary(&self) -> String;
}

struct Sales {
    port: String,
    tickets: u32,
}

impl Report for Sales {
    fn summary(&self) -> String {
        format!("{}: {} tickets", self.port, self.tickets)
    }
}

fn print_board(item: &impl Report) {
    println!("Board: {}", item.summary());
}

fn main() {
    let ash = Sales { port: String::from("Ash Bay"), tickets: 40 };
    print_board(&ash);
}
