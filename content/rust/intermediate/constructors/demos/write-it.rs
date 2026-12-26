struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

fn main() {
    let kestrel = Ferry { name: String::from("Kestrel"), seats: 60, on_board: 0 };
    println!("{}: {} seats, {} on board", kestrel.name, kestrel.seats, kestrel.on_board);
}
