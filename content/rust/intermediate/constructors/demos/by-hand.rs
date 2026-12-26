struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
    crossings: u32,
}

fn main() {
    let swan = Ferry { name: String::from("Swan"), seats: 120, on_board: 0, crossings: 0 };
    let kestrel = Ferry { name: String::from("Kestrel"), seats: 60, on_board: 7, crossings: 0 };
    println!("{}: {} on board, {} crossings", swan.name, swan.on_board, swan.crossings);
    println!("{}: {} on board, {} seats", kestrel.name, kestrel.on_board, kestrel.seats);
}
