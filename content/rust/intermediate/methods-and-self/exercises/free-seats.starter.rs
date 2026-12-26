use std::io;

struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let people: u32 = line.trim().parse().unwrap();
    let heron = Ferry { name: String::from("Heron"), seats: 40, on_board: people };
    println!("{}: {} seats, {} on board", heron.name, heron.seats, heron.on_board);
}
