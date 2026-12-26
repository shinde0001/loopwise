use std::io;

struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

impl Ferry {
    fn free(&self) -> u32 {
        self.seats - self.on_board
    }
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let people: u32 = line.trim().parse().unwrap();
    let heron = Ferry { name: String::from("Heron"), seats: 40, on_board: people };
    println!("{}: {} seats free", heron.name, heron.free());
}
