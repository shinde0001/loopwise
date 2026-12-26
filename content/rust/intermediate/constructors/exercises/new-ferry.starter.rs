use std::io;

struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
    crossings: u32,
}

fn main() {
    let name = read_line();
    let seats: u32 = read_line().parse().unwrap();
    let ferry = Ferry { name: name, seats: seats, on_board: 7, crossings: 0 };
    println!("{}: {} seats, {} on board, {} crossings", ferry.name, ferry.seats, ferry.on_board, ferry.crossings);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
