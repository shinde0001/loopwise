struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

fn main() {
    let kestrel = Ferry { name: String::from("Kestrel"), seats: 60, on_board: 0 };
    println!("{}: {} of {} seats taken", kestrel.name, kestrel.on_board, kestrel.seats);
}
